import { useState, useEffect } from "react";
import type { NavUser } from "@/types/auth";
import hasAuthCookie from "@/utils/hasAuthCookie";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec } from "@/lib/json";

export function useNavbarAuthSection() {
  const [user, setUser] = useState<NavUser>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // Signed-out visitors resolve to null without a request; state is only
    // set once the answer is in.
    const profile: Promise<NavUser> = hasAuthCookie()
      ? clientFetchAPI("/customer/profile", "GET")
          .then((res) => (rec(res)?.data || null) as NavUser)
          .catch(() => null)
      : Promise.resolve(null);
    void profile.then((profileUser) => {
      setUser(profileUser);
      setChecked(true);
    });
  }, []);

  const isLoggedIn = checked && !!user;
  const profilePicture = rec(user)?.profile_picture;

  return { isLoggedIn, profilePicture, user };
}
