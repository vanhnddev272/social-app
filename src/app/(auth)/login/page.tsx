"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Icons } from "@/components/icons";
import Image from "next/image";
import { LoginForm } from "@/components/auth/LoginForm";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { SocialLoginButtons } from "@/components/auth/SocialLoginButtons";
import { useEffect } from "react";
import WFH1Image from "@/assets/images/WFH 1.png";

export default function LoginPage() {
  const { status, update } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status, router]);

  const handleLogin = async (email: string, password: string) => {
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.ok) {
      update();
      router.push("/");
    } else {
      alert("Đăng nhập thất bại");
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <div className="flex-1 flex flex-col justify-center items-center bg-gradient-to-br from-[#3e1bf6] to-[#78c0f8] text-white p-10">
        <h1 className="text-4xl font-bold mb-2">Chello</h1>
        <p className="text-xl font-medium">Creators + Fans = Chello</p>
        <span className="mt-2 text-sm">#LetsGO</span>
        <div className="mt-10">
          <Icons.wallet className="w-48 h-48 opacity-30" />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12">
        <Card className="w-full max-w-md">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-2xl font-semibold text-center">Log In</h2>
            <LoginForm onSubmit={handleLogin} />

            <p className="text-sm text-center">
              Don’t have an account?{" "}
              <a href="#" className="text-blue-500 hover:underline">
                Sign Up
              </a>
            </p>

            <Separator className="my-4" />

            <p className="text-sm text-center">or Log in with</p>

            <SocialLoginButtons />

            <div className="text-xs text-center text-muted-foreground">
              <p>Creators keeps 94% of their earnings</p>
              <p>Creators pay $25/mth or $240 yearly.</p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-10">
          <Image
            src={WFH1Image}
            alt="Illustration"
            className="rounded-xl w-full max-w-md shadow"
            width={100}
            height={100}
          />
        </div>

        <footer className="mt-10 text-xs text-center text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-4 mb-2">
            <a href="#">About</a>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Disclaimer</a>
            <a href="#">Acceptable Use</a>
            <a href="#">FAQ</a>
            <a href="#">Complaints Policy</a>
            <a href="#">Cookie Notice</a>
            <a href="#">DMCA</a>
            <a href="#">USC 2257</a>
            <a href="#">Contact</a>
            <a href="#">Help</a>
            <a href="#">Referral</a>
            <a href="#">Standard Agreement</a>
          </div>
          <p className="mb-1">© 2022 Chello. All rights reserved.</p>
          <div className="flex justify-center gap-2">
            <Icons.instagram />
            <Icons.twitter />
            <Icons.tiktok />
            <Icons.youtube />
          </div>
        </footer>
      </div>
    </div>
  );
}
