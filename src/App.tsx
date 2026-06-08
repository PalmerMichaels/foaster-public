import { useState } from "react";

import { seedAssessments } from "./data/seedAssessments";
import {
  buildRoadmap,
  calculatePortfolioHealth,
  calculateReadinessScore,
  generatePlaybooks,
  getLowestDimensions,
  getMockIntegrationDigest,
  getReadinessBand,
  phaseLabels,
  rankAutomationCandidates
} from "./domain/planning";
import type { IntegrationStatus, ProjectStatus, RoadmapPhase } from "./domain/types";

const statusLabels: Record<ProjectStatus | IntegrationStatus, string> = {
  "on-track": "On track",
  watch: "Watch",
  blocked: "Blocked",
  synced: "Synced",
  warning: "Warning"
};

const formatCurrency = (value: number) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
}).format(value);

const formatNumber = (value: number) => new Intl.NumberFormat("en-US").format(value);

function App() {
  const [selectedAssessmentId, setSelectedAssessmentId] = useState(seedAssessments[0].id);
  const assessment = seedAssessments.find((item) => item.id === selectedAssessmentId) ?? seedAssessments[0];
  const readinessScore = calculateReadinessScore(assessment);
  const readinessBand = getReadinessBand(readinessScore);
  const weakestDimensions = getLowestDimensions(assessment);
  const candidates = rankAutomationCandidates(assessment);
  const roadmap = buildRoadmap(assessment);
  const playbooks = generatePlaybooks(assessment);
  const portfolioHealth = calculatePortfolioHealth(assessment.transformationProjects);
  const integrationDigest = getMockIntegrationDigest(assessment);

  return (
    <main className="workspace-shell">
      <aside className="sidebar" aria-label="Assessment selector">
        <div className="eyebrow">Clean-room public demo</div>
        <h1>AI Transformation Planning Workspace</h1>
        <p>
          Original TypeScript demo using synthetic assessments, generated roadmaps, and mocked integrations only.
        </p>
        <div className="assessment-list">
          {seedAssessments.map((item) => (
            <button
              className={item.id === assessment.id ? "assessment-button active" : "assessment-button"}
              key={item.id}
              onClick={() => setSelectedAssessmentId(item.id)}
              type="button"
            >
              <span>{item.companyName}</span>
              <small>{item.industry}</small>
            </button>
          ))}
        </div>
        <section className="disclaimer-card">
          <strong>Disclaimer</strong>
          <p>
            Synthetic, non-regulated planning software. No real consulting deliverables, legal advice,
            compliance advice, customer data, credentials, or production integrations are included.
          </p>
        </section>
      </aside>

      <section className="content-panel">
        <header className="hero-card">
          <div>
            <div className="eyebrow">Selected synthetic company</div>
            <h2>{assessment.companyName}</h2>
            <p>{assessment.summary}</p>
            <div className="hero-meta">
              <span>{assessment.industry}</span>
              <span>{formatNumber(assessment.employees)} employees</span>
              <span>{integrationDigest.mockedOnly ? "Mocked integrations only" : "Review integration state"}</span>
            </div>
          </div>
          <div className="score-orb" aria-label={`Readiness score ${readinessScore}`}>
            <span>{readinessScore}</span>
            <small>{readinessBand.label}</small>
          </div>
        </header>

        <section className="insight-grid">
          <article className="insight-card span-2">
            <div className="card-heading">
              <div>
                <div className="eyebrow">Readiness signal</div>
                <h3>{readinessBand.nextMove}</h3>
              </div>
              <span className="pill">{readinessBand.label}</span>
            </div>
            <p>{readinessBand.description}</p>
            <div className="dimension-grid">
              {assessment.dimensions.map((dimension) => (
                <div className="dimension-row" key={dimension.id}>
                  <span>{dimension.label}</span>
                  <div className="meter" aria-hidden="true">
                    <span style={{ width: `${dimension.score}%` }} />
                  </div>
                  <strong>{dimension.score}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="insight-card">
            <div className="eyebrow">Weakest dimensions</div>
            <h3>Focus before scale</h3>
            <ul className="plain-list">
              {weakestDimensions.map((dimension) => (
                <li key={dimension.id}>
                  <strong>{dimension.label}</strong>
                  <span>{dimension.risk}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="section-block">
          <div className="section-title">
            <div>
              <div className="eyebrow">Generated roadmap</div>
              <h3>90-day transformation plan</h3>
            </div>
            <span>{roadmap.length} planning moves</span>
          </div>
          <div className="roadmap-grid">
            {(Object.keys(phaseLabels) as RoadmapPhase[]).map((phase) => (
              <article className="roadmap-column" key={phase}>
                <h4>{phaseLabels[phase]}</h4>
                {roadmap.filter((item) => item.phase === phase).map((item) => (
                  <div className="roadmap-item" key={item.id}>
                    <strong>{item.title}</strong>
                    <p>{item.objective}</p>
                    <small>{item.owner} - {item.effortWeeks} weeks</small>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>

        <section className="split-grid">
          <article className="section-block compact">
            <div className="section-title">
              <div>
                <div className="eyebrow">Automation candidates</div>
                <h3>Ranked opportunities</h3>
              </div>
            </div>
            <div className="candidate-list">
              {candidates.map((candidate) => (
                <div className="candidate-card" key={candidate.id}>
                  <div>
                    <strong>{candidate.title}</strong>
                    <span>{candidate.mockedIntegration}</span>
                  </div>
                  <div className="candidate-metrics">
                    <span>{candidate.priorityScore} priority</span>
                    <span>{formatCurrency(candidate.estimatedAnnualValue)}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="section-block compact">
            <div className="section-title">
              <div>
                <div className="eyebrow">Portfolio health</div>
                <h3>{portfolioHealth.healthScore}/100 operating score</h3>
              </div>
            </div>
            <div className="health-grid">
              <div><strong>{portfolioHealth.onTrack}</strong><span>On track</span></div>
              <div><strong>{portfolioHealth.watch}</strong><span>Watch</span></div>
              <div><strong>{portfolioHealth.blocked}</strong><span>Blocked</span></div>
              <div><strong>{portfolioHealth.averageConfidence}%</strong><span>Avg confidence</span></div>
            </div>
            <div className="project-list">
              {assessment.transformationProjects.map((project) => (
                <div className="project-row" key={project.id}>
                  <div>
                    <strong>{project.name}</strong>
                    <span>{project.owner} - {project.phase}</span>
                  </div>
                  <span className={`status ${project.status}`}>{statusLabels[project.status]}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="split-grid">
          <article className="section-block compact">
            <div className="section-title">
              <div>
                <div className="eyebrow">Stakeholder interviews</div>
                <h3>Synthetic discovery notes</h3>
              </div>
            </div>
            <div className="interview-list">
              {assessment.stakeholderInterviews.map((interview) => (
                <figure className="interview-card" key={interview.id}>
                  <blockquote>"{interview.quote}"</blockquote>
                  <figcaption>{interview.stakeholder}, {interview.role}</figcaption>
                  <span>{interview.team} - {interview.sentiment}</span>
                </figure>
              ))}
            </div>
          </article>

          <article className="section-block compact">
            <div className="section-title">
              <div>
                <div className="eyebrow">Mock integrations</div>
                <h3>{integrationDigest.synced}/{integrationDigest.total} synced</h3>
              </div>
              <span>Latest {integrationDigest.newestSync.slice(0, 10)}</span>
            </div>
            <div className="integration-list">
              {assessment.mockIntegrations.map((integration) => (
                <div className="integration-row" key={integration.id}>
                  <div>
                    <strong>{integration.provider}</strong>
                    <span>{integration.description}</span>
                  </div>
                  <span className={`status ${integration.status}`}>{statusLabels[integration.status]}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="section-block">
          <div className="section-title">
            <div>
              <div className="eyebrow">Recommended playbooks</div>
              <h3>Planning actions, not consulting claims</h3>
            </div>
          </div>
          <div className="playbook-grid">
            {playbooks.map((playbook) => (
              <article className="playbook-card" key={playbook.id}>
                <span>{playbook.audience}</span>
                <h4>{playbook.title}</h4>
                <ol>
                  {playbook.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
                <strong>{playbook.successMetric}</strong>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default App;
