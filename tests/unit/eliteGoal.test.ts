import { describe, expect, it } from "vitest";
import { eliteGoalOf } from "@/helpers/Dashboard/EliteStatus/eliteGoal.helpers";

const tiers = [8000, 15000, 30000, 50000].map((point, i) => ({ id: i + 1, point }));
const bronze = { total_points: 9000, elite: { id: 1, point: 8000 } };

describe("the goal on the Elite Status page", () => {
  it("is the next tier, not the one the customer has", () => {
    const progress = { points: 9000, current: { point: 8000 }, next: { point: 15000 } };
    expect(eliteGoalOf(bronze, tiers, progress)).toEqual({ points: 9000, required: 15000, left: 6000, percent: 60 });
  });
  it("comes from the tier list when the dashboard answer is missing", () => {
    expect(eliteGoalOf(bronze, tiers, undefined)).toEqual({ points: 9000, required: 15000, left: 6000, percent: 60 });
  });
  it("is reached at the top tier", () => {
    const user = { total_points: 60000, elite: { id: 4, point: 50000 } };
    const reached = { points: 60000, required: 50000, left: 0, percent: 100 };
    expect(eliteGoalOf(user, tiers, { points: 60000, current: { point: 50000 }, next: null })).toEqual(reached);
    expect(eliteGoalOf(user, tiers, undefined)).toEqual(reached);
  });
});
