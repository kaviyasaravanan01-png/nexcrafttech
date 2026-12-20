import Link from "next/link";
import LoginForm from "./LoginForm";

export const metadata = { title: "Sign in" };

const MESSAGES = {
  link: "That link has expired or was already used. Request a new one below.",
  profile: "We could not find your profile. Please contact NexCraft.",
};

export default async function LoginPage({ searchParams }) {
  const { error, next } = await searchParams;
  return (
    <main className="pt-auth">
      <div className="pt-auth-card">
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <Link href="/" className="pt-brand" style={{ justifyContent: "center", fontSize: 20 }}>
            <span>NexCraft</span>
            <small>Learning Portal</small>
          </Link>
        </div>
        <div className="tc-card">
          <h1 className="tc-h3" style={{ fontSize: "1.3rem", marginBottom: 4 }}>Sign in</h1>
          <p className="tc-muted" style={{ marginBottom: "1.1rem" }}>
            For enrolled learners and trainers. Your account is created by NexCraft when you enroll.
          </p>
          {error && MESSAGES[error] && <p className="pt-banner danger" role="alert">{MESSAGES[error]}</p>}
          <LoginForm next={typeof next === "string" ? next : ""} />
          <p className="tc-muted" style={{ textAlign: "center", marginTop: "1rem" }}>
            <Link href="/portal/forgot" style={{ color: "#c9a96e" }}>Forgot or need to set your password?</Link>
          </p>
        </div>
        <p className="tc-muted" style={{ textAlign: "center", marginTop: "1rem" }}>
          Not enrolled yet? <Link href="/courses" style={{ color: "#c9a96e" }}>Browse courses</Link>
        </p>
      </div>
    </main>
  );
}
