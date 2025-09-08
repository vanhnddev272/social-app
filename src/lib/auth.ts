import { getSession } from "next-auth/react";

export const refreshSession = async () => {
  try {
    // Make a direct API call to refresh the session
    const response = await fetch("/api/auth/refresh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      const result = await response.json();
      return result.session;
    } else {
      console.error("Failed to refresh session:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Failed to refresh session:", error);
    return null;
  }
};

export const isSessionExpired = (expiresAt: string | Date): boolean => {
  const expiryDate = new Date(expiresAt);
  const now = new Date();
  const isExpired = expiryDate <= now;

  // Debug logging
  console.log("Session expiration check:", {
    expiresAt,
    expiryDate: expiryDate.toISOString(),
    now: now.toISOString(),
    isExpired,
    timeUntilExpiry: expiryDate.getTime() - now.getTime(),
  });

  return isExpired;
};

export const getTimeUntilExpiry = (expiresAt: string | Date): number => {
  const expiryDate = new Date(expiresAt);
  const now = new Date();
  return expiryDate.getTime() - now.getTime();
};

export const debugSession = (session: any) => {
  console.log("Session debug info:", {
    user: session?.user ? "Present" : "Missing",
    expires: session?.expires,
    expiresDate: session?.expires
      ? new Date(session.expires).toISOString()
      : "N/A",
    isExpired: session?.expires ? isSessionExpired(session.expires) : "N/A",
    timeUntilExpiry: session?.expires
      ? getTimeUntilExpiry(session.expires)
      : "N/A",
  });
};
