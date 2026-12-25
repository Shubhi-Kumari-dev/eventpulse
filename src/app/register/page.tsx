import { RegisterForm } from "@/components/RegisterForm";
import { RoleNavbar } from "@/components/RoleNavbar";
import { getPrincipalFromRequest } from "@/server/guards";

export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  const principal = await getPrincipalFromRequest().catch(() => null);
  const navbarUser = principal?.type === "USER" ? principal.user : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <RoleNavbar user={navbarUser} activeNav="auth" />
      <main className="flex-1 flex items-center justify-center px-gutter-md py-gutter-lg md:py-section">
        <RegisterForm />
      </main>
    </div>
  );
}
