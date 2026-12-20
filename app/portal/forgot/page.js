import Link from "next/link";
import ForgotForm from "./ForgotForm";

export const metadata = { title: "Reset password" };

export default function ForgotPage() {
  return (
    <main className="pt-auth">
      <div className="pt-auth-card">
        <div className="tc-card">
          <h1 className="tc-h3" style={{ fontSize: "1.3rem", marginBottom: 4 }}>Set or reset your password</h1>
          <p className="tc-muted" style={{ marginBottom: "1.1rem" }}>
            Enter the email NexCraft has for you. If an account exists, we will email you a one-time link.
          </p>
          <ForgotForm />
          <p className="tc-muted" style={{ textAlign: "center", marginTop: "1rem" }}>
            <Link href="/portal/login" style={{ color: "#c9a96e" }}>Back to sign in</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
