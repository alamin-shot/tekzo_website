import { getEliteTiers } from "@/services/account/getEliteTiers";
import { getAuthUser } from "@/services/account/getAuthUser";
import EliteContent from "@/Components/Dashboard/EliteStatus/EliteContent";

export default async function PointsPage() {
  const [user, tiers] = await Promise.all([getAuthUser(), getEliteTiers()]);

  return (
    <div className="w-full">
      <title>Elite Status - Tekzo Dashboard</title>

      <EliteContent user={user} tiers={tiers} />
    </div>
  );
}
