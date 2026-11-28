import { redirect } from "next/navigation";
import Link from "next/link";
import { loginAdmin } from "@/app/admin/actions";
import { currentAdmin } from "@/lib/admin-auth";

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await currentAdmin()) redirect("/admin");
  const { error } = await searchParams;

  return (
    <main className="admin-login-page">
      <form className="admin-login-card" action={loginAdmin}>
        <Link className="brand" href="/">
          <span className="brand-mark">V</span>
          <span>VISION TECH <b>SHILPI</b></span>
        </Link>
        <p className="eyebrow">SECURE CONTENT MANAGEMENT</p>
        <h1>Administrator sign in</h1>
        {error && (
          <p className="form-error" role="alert">
            {error === "unavailable"
              ? "Sign-in is temporarily unavailable. Please try again shortly."
              : "The email or password is incorrect, or sign-in is temporarily limited."}
          </p>
        )}
        <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={200} /></label>
        <button className="button" type="submit">Sign in</button>
      </form>
    </main>
  );
}
