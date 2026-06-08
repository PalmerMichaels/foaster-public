import type { CompanyAssessment } from "../domain/types";

export const seedAssessments: CompanyAssessment[] = [
  {
    id: "northstar-furnishings",
    companyName: "Northstar Furnishings",
    industry: "Furniture distribution",
    employees: 850,
    summary: "Synthetic distributor planning how AI could reduce handoff delays across sales, service, and replenishment workflows.",
    dimensions: [
      {
        id: "strategy",
        label: "Strategy clarity",
        score: 68,
        owner: "Chief operating officer",
        evidence: "Leaders agree on service speed and margin goals, but pilot success criteria vary by department.",
        risk: "Teams may optimize local metrics without a shared transformation scorecard."
      },
      {
        id: "data",
        label: "Data readiness",
        score: 54,
        owner: "Data platform manager",
        evidence: "Order and service records exist, but exception reasons are inconsistently tagged.",
        risk: "Pilots may overfit to clean examples while missing common edge cases."
      },
      {
        id: "governance",
        label: "Governance rhythm",
        score: 47,
        owner: "Transformation sponsor",
        evidence: "Review forums exist for technology spend, but AI-specific decision rights are still informal.",
        risk: "Escalation paths for model-assisted recommendations could remain ambiguous."
      },
      {
        id: "operations",
        label: "Workflow discipline",
        score: 61,
        owner: "Revenue operations lead",
        evidence: "Core workflows are documented in swimlanes, yet exception handling depends on tribal knowledge.",
        risk: "Automation may shift bottlenecks to senior coordinators instead of reducing workload."
      },
      {
        id: "adoption",
        label: "Adoption capacity",
        score: 52,
        owner: "Enablement director",
        evidence: "Managers are curious, while frontline teams want clearer guidance on what remains human-owned.",
        risk: "Pilot usage could flatten if teams do not trust the recommendation review process."
      },
      {
        id: "infrastructure",
        label: "Platform fit",
        score: 58,
        owner: "Enterprise systems lead",
        evidence: "APIs are available for several systems, but integration queues are already overloaded.",
        risk: "A pilot may wait on scarce integration capacity unless mocked flows prove value first."
      }
    ],
    stakeholderInterviews: [
      {
        id: "ns-i-1",
        stakeholder: "Maya Chen",
        role: "VP of customer operations",
        team: "Service",
        sentiment: "supportive",
        quote: "If we can explain why a case is routed a certain way, my managers will test it.",
        goals: ["Reduce backlog spikes", "Standardize escalation notes"],
        blockers: ["Uneven case tags", "Manual QA sampling"]
      },
      {
        id: "ns-i-2",
        stakeholder: "Jon Bell",
        role: "Revenue operations lead",
        team: "Sales operations",
        sentiment: "curious",
        quote: "The quote desk loses time deciding which exceptions are real exceptions.",
        goals: ["Shorten quote cycle time", "Make approval rules visible"],
        blockers: ["Regional discount variants", "Spreadsheet handoffs"]
      },
      {
        id: "ns-i-3",
        stakeholder: "Priya Nair",
        role: "Enablement director",
        team: "People enablement",
        sentiment: "concerned",
        quote: "People need to see the boundaries before they believe the tool is there to help.",
        goals: ["Clarify human review points", "Create manager-ready training loops"],
        blockers: ["Change fatigue", "Unclear pilot communication"]
      }
    ],
    processSignals: [
      {
        id: "ns-p-1",
        area: "Quote-to-cash exceptions",
        workflow: "Discount and delivery exception review",
        frictionHoursMonthly: 420,
        automationFit: 82,
        dataQuality: 63,
        integrationReadiness: 58,
        mockedIntegration: "Mock CRM opportunity feed",
        blockers: ["Discount policy variants", "Approval threshold cleanup"]
      },
      {
        id: "ns-p-2",
        area: "Support triage",
        workflow: "Inbound service ticket classification and routing",
        frictionHoursMonthly: 510,
        automationFit: 76,
        dataQuality: 72,
        integrationReadiness: 65,
        mockedIntegration: "Mock ticketing queue",
        blockers: ["Historical tag drift", "Manager review capacity"]
      },
      {
        id: "ns-p-3",
        area: "Field service scheduling",
        workflow: "Technician assignment and reschedule recommendations",
        frictionHoursMonthly: 330,
        automationFit: 69,
        dataQuality: 52,
        integrationReadiness: 49,
        mockedIntegration: "Mock dispatch calendar",
        blockers: ["Incomplete travel windows", "Manual territory overrides"]
      },
      {
        id: "ns-p-4",
        area: "Inventory replenishment",
        workflow: "Branch-level reorder recommendation review",
        frictionHoursMonthly: 620,
        automationFit: 88,
        dataQuality: 46,
        integrationReadiness: 54,
        mockedIntegration: "Mock ERP event stream",
        blockers: ["Supplier lead-time variance", "Slow item master cleanup"]
      }
    ],
    transformationProjects: [
      {
        id: "ns-t-1",
        name: "Exception taxonomy cleanup",
        owner: "Revenue operations lead",
        status: "on-track",
        phase: "Discovery",
        impactScore: 74,
        confidence: 72,
        dueInWeeks: 3
      },
      {
        id: "ns-t-2",
        name: "Service routing pilot brief",
        owner: "VP of customer operations",
        status: "watch",
        phase: "Design",
        impactScore: 68,
        confidence: 59,
        dueInWeeks: 5
      },
      {
        id: "ns-t-3",
        name: "AI usage policy draft",
        owner: "Transformation sponsor",
        status: "blocked",
        phase: "Approval",
        impactScore: 81,
        confidence: 44,
        dueInWeeks: 2
      }
    ],
    mockIntegrations: [
      {
        id: "ns-m-1",
        provider: "Mock CRM",
        status: "synced",
        description: "Synthetic opportunity and discount exception sample loaded.",
        lastSync: "2026-05-30T14:30:00Z",
        mocked: true
      },
      {
        id: "ns-m-2",
        provider: "Mock Ticketing",
        status: "synced",
        description: "Synthetic support queue tags refreshed for triage modeling.",
        lastSync: "2026-05-31T16:10:00Z",
        mocked: true
      },
      {
        id: "ns-m-3",
        provider: "Mock ERP",
        status: "warning",
        description: "Synthetic replenishment events include known lead-time variance.",
        lastSync: "2026-05-29T09:45:00Z",
        mocked: true
      },
      {
        id: "ns-m-4",
        provider: "Mock Identity",
        status: "blocked",
        description: "No real identity connection is configured; demo uses local roles only.",
        lastSync: "2026-05-28T12:00:00Z",
        mocked: true
      }
    ]
  },
  {
    id: "luma-components",
    companyName: "Luma Components",
    industry: "Specialty electronics manufacturing",
    employees: 420,
    summary: "Synthetic manufacturer exploring AI-assisted planning across procurement, production exceptions, and customer promise dates.",
    dimensions: [
      {
        id: "strategy",
        label: "Strategy clarity",
        score: 73,
        owner: "General manager",
        evidence: "Leaders have a concise productivity thesis tied to planner throughput and customer reliability.",
        risk: "The plan may underweight supervisor adoption if it stays finance-led."
      },
      {
        id: "data",
        label: "Data readiness",
        score: 66,
        owner: "Analytics lead",
        evidence: "Production and supplier records are structured, with quality notes still captured inconsistently.",
        risk: "Quality exceptions may require manual review until tags are normalized."
      },
      {
        id: "governance",
        label: "Governance rhythm",
        score: 62,
        owner: "Program manager",
        evidence: "Weekly operating reviews can absorb pilot decisions, but AI-specific escalation rules are new.",
        risk: "Decision rights could be debated during exceptions unless documented early."
      },
      {
        id: "operations",
        label: "Workflow discipline",
        score: 74,
        owner: "Plant operations director",
        evidence: "Planner workflows are measurable and supervisors already review exception queues daily.",
        risk: "High-volume production periods may reduce time for pilot retrospectives."
      },
      {
        id: "adoption",
        label: "Adoption capacity",
        score: 64,
        owner: "Continuous improvement lead",
        evidence: "Supervisors are used to structured experiments and want practical enablement materials.",
        risk: "Planner trust depends on seeing clear override handling."
      },
      {
        id: "infrastructure",
        label: "Platform fit",
        score: 69,
        owner: "IT systems owner",
        evidence: "Core systems can produce extracts for simulation, with no need for live credentials in the demo.",
        risk: "Live integration sequencing should wait until synthetic pilots show value."
      }
    ],
    stakeholderInterviews: [
      {
        id: "lc-i-1",
        stakeholder: "Nora Fields",
        role: "Plant operations director",
        team: "Operations",
        sentiment: "supportive",
        quote: "The best pilot would help planners spot which exceptions deserve attention first.",
        goals: ["Stabilize promise dates", "Reduce manual exception review"],
        blockers: ["Quality notes vary by line", "Planner calendars are tight"]
      },
      {
        id: "lc-i-2",
        stakeholder: "Sam Rivera",
        role: "Procurement manager",
        team: "Supply chain",
        sentiment: "curious",
        quote: "Supplier risk scoring would help if we can show the assumptions plainly.",
        goals: ["Prioritize supplier follow-up", "Avoid avoidable expedites"],
        blockers: ["Supplier response history is scattered", "Expedite costs need cleanup"]
      }
    ],
    processSignals: [
      {
        id: "lc-p-1",
        area: "Supplier risk review",
        workflow: "Weekly supplier delay and expedite planning",
        frictionHoursMonthly: 280,
        automationFit: 81,
        dataQuality: 68,
        integrationReadiness: 70,
        mockedIntegration: "Mock supplier portal extract",
        blockers: ["Supplier response categories", "Expedite cost normalization"]
      },
      {
        id: "lc-p-2",
        area: "Production exception triage",
        workflow: "Daily planner exception sorting",
        frictionHoursMonthly: 360,
        automationFit: 84,
        dataQuality: 71,
        integrationReadiness: 72,
        mockedIntegration: "Mock production queue",
        blockers: ["Quality note taxonomy", "Supervisor review rhythm"]
      },
      {
        id: "lc-p-3",
        area: "Promise-date assistant",
        workflow: "Customer delivery date adjustment review",
        frictionHoursMonthly: 240,
        automationFit: 73,
        dataQuality: 62,
        integrationReadiness: 66,
        mockedIntegration: "Mock order book",
        blockers: ["Customer priority rules", "Sales escalation policy"]
      }
    ],
    transformationProjects: [
      {
        id: "lc-t-1",
        name: "Planner exception scorecard",
        owner: "Continuous improvement lead",
        status: "on-track",
        phase: "Pilot design",
        impactScore: 77,
        confidence: 78,
        dueInWeeks: 4
      },
      {
        id: "lc-t-2",
        name: "Supplier signal cleanup",
        owner: "Procurement manager",
        status: "on-track",
        phase: "Discovery",
        impactScore: 69,
        confidence: 70,
        dueInWeeks: 6
      },
      {
        id: "lc-t-3",
        name: "Supervisor enablement kit",
        owner: "Plant operations director",
        status: "watch",
        phase: "Planning",
        impactScore: 63,
        confidence: 61,
        dueInWeeks: 7
      }
    ],
    mockIntegrations: [
      {
        id: "lc-m-1",
        provider: "Mock Supplier Portal",
        status: "synced",
        description: "Synthetic supplier delay history loaded for planning simulations.",
        lastSync: "2026-06-01T10:20:00Z",
        mocked: true
      },
      {
        id: "lc-m-2",
        provider: "Mock Production Queue",
        status: "synced",
        description: "Synthetic production exception queue refreshed.",
        lastSync: "2026-06-01T11:05:00Z",
        mocked: true
      },
      {
        id: "lc-m-3",
        provider: "Mock Order Book",
        status: "warning",
        description: "Synthetic order-priority rules need stakeholder review.",
        lastSync: "2026-05-31T18:00:00Z",
        mocked: true
      }
    ]
  }
];
