import type {
  AutomationCandidate,
  CompanyAssessment,
  MockIntegrationDigest,
  Playbook,
  PortfolioHealth,
  ReadinessBand,
  ReadinessDimension,
  ReadinessDimensionId,
  RoadmapItem,
  RoadmapPhase
} from "./types";

const DIMENSION_WEIGHTS: Record<ReadinessDimensionId, number> = {
  strategy: 0.18,
  data: 0.2,
  governance: 0.14,
  operations: 0.16,
  adoption: 0.16,
  infrastructure: 0.16
};

export const phaseLabels: Record<RoadmapPhase, string> = {
  "days-0-30": "0-30 days",
  "days-31-60": "31-60 days",
  "days-61-90": "61-90 days"
};

export function calculateReadinessScore(assessment: CompanyAssessment): number {
  const weightedScore = assessment.dimensions.reduce((total, dimension) => {
    return total + dimension.score * DIMENSION_WEIGHTS[dimension.id];
  }, 0);

  return Math.round(weightedScore);
}

export function getReadinessBand(score: number): ReadinessBand {
  if (score >= 75) {
    return {
      label: "Scale",
      description: "Core foundations are present and the plan can emphasize governed expansion.",
      nextMove: "Select two high-confidence workflows and define scale controls before broad rollout."
    };
  }

  if (score >= 55) {
    return {
      label: "Activation",
      description: "The organization has useful signals, but execution needs tighter sequencing.",
      nextMove: "Convert scattered experiments into a prioritized 90-day portfolio with owners."
    };
  }

  return {
    label: "Foundation",
    description: "Transformation work should start with shared goals, usable data paths, and adoption basics.",
    nextMove: "Resolve the weakest readiness dimensions before launching automation pilots."
  };
}

export function getLowestDimensions(assessment: CompanyAssessment, count = 3): ReadinessDimension[] {
  return [...assessment.dimensions].sort((a, b) => a.score - b.score).slice(0, count);
}

export function rankAutomationCandidates(assessment: CompanyAssessment): AutomationCandidate[] {
  return assessment.processSignals
    .map((signal, index) => {
      const readiness = (signal.dataQuality + signal.integrationReadiness) / 2;
      const frictionScore = Math.min(signal.frictionHoursMonthly / 6, 100);
      const priorityScore = Math.round(
        signal.automationFit * 0.45 + readiness * 0.3 + frictionScore * 0.25
      );
      const estimatedAnnualValue = Math.round(
        (signal.frictionHoursMonthly * 12 * 95 * (signal.automationFit / 100) * (readiness / 100)) / 100
      ) * 100;
      const effortWeeks = Math.max(2, Math.round((200 - signal.automationFit - readiness) / 25) + 1);

      return {
        id: `candidate-${assessment.id}-${index + 1}`,
        area: signal.area,
        title: `${signal.area} automation blueprint`,
        priorityScore,
        estimatedAnnualValue,
        effortWeeks,
        blockers: signal.blockers,
        mockedIntegration: signal.mockedIntegration
      };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore || b.estimatedAnnualValue - a.estimatedAnnualValue);
}

export function buildRoadmap(assessment: CompanyAssessment): RoadmapItem[] {
  const weakestDimensions = getLowestDimensions(assessment);
  const candidates = rankAutomationCandidates(assessment);
  const weakest = weakestDimensions[0];
  const secondWeakest = weakestDimensions[1] ?? weakest;
  const topCandidate = candidates[0];

  const launchItems: RoadmapItem[] = [
    {
      id: `${assessment.id}-charter`,
      phase: "days-0-30",
      title: "Transformation charter and decision map",
      objective: `Align sponsors on goals, owners, and constraints for ${assessment.companyName}.`,
      owner: weakest.owner,
      impact: `Creates a shared operating model for the ${weakest.label.toLowerCase()} gap.`,
      effortWeeks: 2,
      dependencies: ["Sponsor interviews", "Current project inventory"]
    },
    {
      id: `${assessment.id}-data-readiness`,
      phase: "days-0-30",
      title: "Data path and risk review",
      objective: `Trace the data needed for ${topCandidate.area.toLowerCase()} without connecting to real systems.`,
      owner: secondWeakest.owner,
      impact: `Reduces avoidable risk around ${secondWeakest.label.toLowerCase()} before pilots begin.`,
      effortWeeks: 3,
      dependencies: ["Synthetic workflow sample", "Mock integration contract"]
    }
  ];

  const pilotItems = candidates.slice(0, 2).map<RoadmapItem>((candidate, index) => ({
    id: `${assessment.id}-pilot-${index + 1}`,
    phase: "days-31-60",
    title: `${candidate.area} pilot design`,
    objective: `Prototype decision support and handoff logic for ${candidate.area.toLowerCase()}.`,
    owner: index === 0 ? "Automation lead" : "Operations lead",
    impact: `Targets ${candidate.estimatedAnnualValue.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    })} in modeled annual value using ${candidate.mockedIntegration}.`,
    effortWeeks: candidate.effortWeeks,
    dependencies: candidate.blockers.length > 0 ? candidate.blockers : ["Pilot acceptance criteria"]
  }));

  const scaleItems: RoadmapItem[] = [
    {
      id: `${assessment.id}-scale-loop`,
      phase: "days-61-90",
      title: "Adoption loop and portfolio dashboard",
      objective: "Track pilot usage, exception reasons, stakeholder confidence, and next-wave candidates.",
      owner: "Transformation office",
      impact: "Turns isolated pilots into a governed operating rhythm for continued planning.",
      effortWeeks: 4,
      dependencies: ["Pilot retrospectives", "Metric definitions", "Mock integration digest"]
    }
  ];

  return [...launchItems, ...pilotItems, ...scaleItems];
}

export function generatePlaybooks(assessment: CompanyAssessment): Playbook[] {
  const weakestDimensions = getLowestDimensions(assessment);
  const candidates = rankAutomationCandidates(assessment);
  const topCandidate = candidates[0];

  return [
    {
      id: `${assessment.id}-playbook-alignment`,
      title: "Decision inventory workshop",
      audience: "Executive sponsors and workflow owners",
      steps: [
        "List recurring decisions by workflow and owner.",
        "Separate judgment, policy, and data-access constraints.",
        `Prioritize decisions connected to ${topCandidate.area.toLowerCase()}.`
      ],
      successMetric: "Every candidate workflow has an owner, metric, risk note, and stop condition."
    },
    {
      id: `${assessment.id}-playbook-data`,
      title: "Synthetic data readiness sprint",
      audience: "Data, operations, and platform teams",
      steps: [
        "Draft the minimum fields required for a pilot decision.",
        "Create a synthetic event sample instead of connecting production systems.",
        `Review gaps related to ${weakestDimensions.map((dimension) => dimension.label).join(", ")}.`
      ],
      successMetric: "Pilot data requirements can be tested with mocked inputs and documented assumptions."
    },
    {
      id: `${assessment.id}-playbook-adoption`,
      title: "Human-in-the-loop adoption loop",
      audience: "Managers, frontline teams, and change leads",
      steps: [
        "Define where people approve, reject, or override AI-assisted recommendations.",
        "Track exception reasons weekly.",
        "Publish learning notes before expanding scope."
      ],
      successMetric: "Teams can explain what changed, what remains manual, and how decisions are reviewed."
    }
  ];
}

export function calculatePortfolioHealth(projects: CompanyAssessment["transformationProjects"]): PortfolioHealth {
  const total = projects.length;
  const onTrack = projects.filter((project) => project.status === "on-track").length;
  const watch = projects.filter((project) => project.status === "watch").length;
  const blocked = projects.filter((project) => project.status === "blocked").length;
  const averageConfidence = total === 0
    ? 0
    : Math.round(projects.reduce((sum, project) => sum + project.confidence, 0) / total);
  const totalImpact = projects.reduce((sum, project) => sum + project.impactScore, 0);
  const healthScore = total === 0
    ? 0
    : Math.max(0, Math.min(100, Math.round((onTrack / total) * 50 + averageConfidence * 0.4 - watch * 4 - blocked * 10)));

  return {
    total,
    onTrack,
    watch,
    blocked,
    averageConfidence,
    healthScore,
    totalImpact
  };
}

export function getMockIntegrationDigest(assessment: CompanyAssessment): MockIntegrationDigest {
  const events = assessment.mockIntegrations;
  const newestSync = events.reduce((latest, event) => {
    return event.lastSync > latest ? event.lastSync : latest;
  }, "");

  return {
    total: events.length,
    synced: events.filter((event) => event.status === "synced").length,
    warnings: events.filter((event) => event.status === "warning").length,
    blocked: events.filter((event) => event.status === "blocked").length,
    newestSync,
    mockedOnly: events.every((event) => event.mocked)
  };
}
