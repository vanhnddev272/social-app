import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { setAuthToken } from "@/services/instance";

export const useAuth = () => {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (session?.user) {
      // Set token in axios instance
      setAuthToken(session.user.token);
      // Also save to localStorage as fallback
      localStorage.setItem("accessToken", session.user.token);
    } else if (status === "unauthenticated") {
      // Clear token when user is not authenticated
      setAuthToken(null);
      localStorage.removeItem("accessToken");
    }
  }, [session?.user, status]);

  return { session, status };
};
