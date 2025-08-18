"use client";

import AuthProvider from "@/providers/session-provider";
import React from "react";

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AuthProvider>{children}</AuthProvider>
    </>
  );
}
