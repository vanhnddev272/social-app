"use client";

import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { signIn } from "next-auth/react";

type SocialProvider = "google" | "github" | "facebook" | "twitter";

type SocialButtonProps = {
  content: string;
  provider: SocialProvider;
};

const SocialButton = ({ content, provider }: SocialButtonProps) => {
  const getProviderIcon = (provider: SocialProvider) => {
    switch (provider) {
      case "google":
        return <Icons.google className="w-4 h-4 mr-2" />;
      // case "github":
      //   return <Icons.github className="w-4 h-4 mr-2" />;
      case "facebook":
        return <Icons.facebook className="w-4 h-4 mr-2" />;
      case "twitter":
        return <Icons.twitter className="w-4 h-4 mr-2" />;
      default:
        return null;
    }
  };

  return (
    <Button
      variant="outline"
      onClick={() => signIn(provider, { callbackUrl: "/" })}
      className="flex-1"
    >
      {getProviderIcon(provider)}
      {content}
    </Button>
  );
};

export function SocialLoginButtons() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <SocialButton content="Google" provider="google" />

      <SocialButton content="Facebook" provider="facebook" />

      <SocialButton content="Twitter" provider="twitter" />
    </div>
  );
}
