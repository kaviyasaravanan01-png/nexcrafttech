import UpdatePasswordForm from "./UpdatePasswordForm";

export const metadata = { title: "Choose a password" };

export default function UpdatePasswordPage() {
  return (
    <main className="pt-auth">
      <div className="pt-auth-card">
        <div className="tc-card">
          <h1 className="tc-h3" style={{ fontSize: "1.3rem", marginBottom: 4 }}>Choose your password</h1>
          <p className="tc-muted" style={{ marginBottom: "1.1rem" }}>At least 10 characters. You will use it to sign in.</p>
          <UpdatePasswordForm />
        </div>
      </div>
    </main>
  );
}
