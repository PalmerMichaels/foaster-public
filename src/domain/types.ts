export type ReadinessDimensionId =
  | "strategy"
  | "data"
  | "governance"
  | "operations"
  | "adoption"
  | "infrastructure";

export type Sentiment = "supportive" | "curious" | "concerned";

export type ProjectStatus = "on-track" | "watch" | "blocked";

export type IntegrationStatus = "synced" | "warning" | "blocked";

export type RoadmapPhase = "days-0-30" | "days-31-60" | "days-61-90";

export interface ReadinessDimension {
  id: ReadinessDimensionId;
  label: string;
  score: number;
  owner: string;
  evidence: string;
  risk: string;
}

export interface StakeholderInterview {
  id: string;
  stakeholder: string;
  role: string;
  team: string;
  sentiment: Sentiment;
  quote: string;
  goals: string[];
  blockers: string[];
}

export interface ProcessSignal {
  id: string;
  area: string;
  workflow: string;
  frictionHoursMonthly: number;
  automationFit: number;
  dataQuality: number;
  integrationReadiness: number;
  mockedIntegration: string;
  blockers: string[];
}

export interface TransformationProject {
  id: string;
  name: string;
  owner: string;
  status: ProjectStatus;
  phase: string;
  impactScore: number;
  confidence: number;
  dueInWeeks: number;
}

export interface MockIntegrationEvent {
  id: string;
  provider: string;
  status: IntegrationStatus;
  description: string;
  lastSync: string;
  mocked: true;
}

export interface CompanyAssessment {
  id: string;
  companyName: string;
  industry: string;
  employees: number;
  summary: string;
  dimensions: ReadinessDimension[];
  stakeholderInterviews: StakeholderInterview[];
  processSignals: ProcessSignal[];
  transformationProjects: TransformationProject[];
  mockIntegrations: MockIntegrationEvent[];
}

export interface ReadinessBand {
  label: "Foundation" | "Activation" | "Scale";
  description: string;
  nextMove: string;
}

export interface AutomationCandidate {
  id: string;
  area: string;
  title: string;
  priorityScore: number;
  estimatedAnnualValue: number;
  effortWeeks: number;
  blockers: string[];
  mockedIntegration: string;
}

export interface RoadmapItem {
  id: string;
  phase: RoadmapPhase;
  title: string;
  objective: string;
  owner: string;
  impact: string;
  effortWeeks: number;
  dependencies: string[];
}

export interface Playbook {
  id: string;
  title: string;
  audience: string;
  steps: string[];
  successMetric: string;
}

export interface PortfolioHealth {
  total: number;
  onTrack: number;
  watch: number;
  blocked: number;
  averageConfidence: number;
  healthScore: number;
  totalImpact: number;
}

export interface MockIntegrationDigest {
  total: number;
  synced: number;
  warnings: number;
  blocked: number;
  newestSync: string;
  mockedOnly: boolean;
}
