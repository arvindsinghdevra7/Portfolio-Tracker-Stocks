import { type Metadata } from "next";
import { AuthSplitLayout } from "@/features/auth/components/AuthSplitLayout";
import { AuthFormCard } from "@/features/auth/components/AuthFormCard";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Log in — ${siteConfig.name}`,
  description: siteConfig.description,
};

export default function LoginPage() {
  return (
    <AuthSplitLayout>
      <AuthFormCard />
    </AuthSplitLayout>
  );
}