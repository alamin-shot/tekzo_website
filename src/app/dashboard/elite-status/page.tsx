import { getEliteTiers } from "@/services/account/getEliteTiers";
import { getAuthUser } from "@/services/account/getAuthUser";
import { getDashboard } from "@/services/account/getRecentOrder";
import { eliteGoalOf } from "@/helpers/Dashboard/EliteStatus/eliteGoal.helpers";
import { rec } from "@/lib/json";
import EliteContent from "@/Components/Dashboard/EliteStatus/EliteContent";

export default async function PointsPage() {
  const [user, tiers, dashboard] = await Promise.all([getAuthUser(), getEliteTiers(), getDashboard()]);

  return (
    <div className="w-full">
      <title>Elite Status - Tekzo Dashboard</title>

      <EliteContent user={user} tiers={tiers} goal={eliteGoalOf(user, tiers, rec(dashboard)?.elite_progress)} />
    </div>
  );
}
