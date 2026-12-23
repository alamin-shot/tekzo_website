import { getAuthUser } from "@/services/account/getAuthUser";
import EditProfile from "@/Components/Dashboard/EditProfile/EditProfile";

export default async function Page() {
  const user = await getAuthUser();
  return (
    <div className="w-full">
      <title>Edit Profile - Tekzo Dashboard</title>

      <EditProfile user={user} />
    </div>
  );
}
