import { describe, expect, it } from "vitest";

import { seedAssessments } from "../data/seedAssessments";
import {
  buildRoadmap,
  calculatePortfolioHealth,
  calculateReadinessScore,
  generatePlaybooks,
  getMockIntegrationDigest,
  getReadinessBand,
  rankAutomationCandidates
} from "./planning";

describe("planning engine", () => {
  const northstar = seedAssessments[0];

  it("calculates a deterministic readiness score and band", () => {
    const score = calculateReadinessScore(northstar);

    expect(score).toBe(57);
    expect(getReadinessBand(score).label).toBe("Activation");
  });

  it("ranks automation candidates by value, fit, and readiness", () => {
    const candidates = rankAutomationCandidates(northstar);

    expect(candidates[0]).toMatchObject({
      area: "Inventory replenishment",
      priorityScore: 80,
      mockedIntegration: "Mock ERP event stream"
    });
    expect(candidates.map((candidate) => candidate.priorityScore)).toEqual([80, 76, 73, 60]);
  });

  it("builds a 90-day roadmap and playbook set", () => {
    const roadmap = buildRoadmap(northstar);
    const playbooks = generatePlaybooks(northstar);

    expect(roadmap.some((item) => item.phase === "days-0-30")).toBe(true);
    expect(roadmap.some((item) => item.phase === "days-31-60")).toBe(true);
    expect(roadmap.some((item) => item.phase === "days-61-90")).toBe(true);
    expect(playbooks).toHaveLength(3);
  });

  it("summarizes portfolio health and mocked integration state", () => {
    const health = calculatePortfolioHealth(northstar.transformationProjects);
    const digest = getMockIntegrationDigest(northstar);

    expect(health).toMatchObject({
      total: 3,
      onTrack: 1,
      watch: 1,
      blocked: 1,
      totalImpact: 223
    });
    expect(digest).toEqual({
      total: 4,
      synced: 2,
      warnings: 1,
      blocked: 1,
      newestSync: "2026-05-31T16:10:00Z",
      mockedOnly: true
    });
  });
});
