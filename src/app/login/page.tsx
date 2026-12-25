import { RoleNavbar } from "@/components/RoleNavbar";
import { SignInForm } from "@/components/SignInForm";
import { getPrincipalFromRequest } from "@/server/guards";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const principal = await getPrincipalFromRequest().catch(() => null);
  const navbarUser = principal?.type === "USER" ? principal.user : null;
  const demoMode = process.env.DEMO_MODE === "true";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <RoleNavbar user={navbarUser} activeNav="auth" />
      <main className="flex-1 w-full flex flex-col items-center justify-center px-gutter-lg md:px-page-margin py-gutter-xl md:py-section">
        <SignInForm demoMode={demoMode} />
      </main>
    </div>
  );
}
