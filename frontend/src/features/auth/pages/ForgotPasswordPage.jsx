import { useState } from "react";
import AuthLayout from "../../../app/layouts/AuthLayout";
import { Link } from "../../../app/router/RouterProvider";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Button, Icon, Input } from "../../../components";

function ForgotPasswordPage() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState("ayesha@meridianlabs.io");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/auth/check-inbox");
  };

  return (
    <AuthLayout>
      <Link
        to={ROUTES.AUTH.LOGIN}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-text"
      >
        <Icon name="arrowLeft" size={14} />
        Back to sign in
      </Link>

      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-primary">
        <Icon name="lock" size={20} />
      </div>

      <div className="mb-6">
        <h2 className="text-[26px] font-bold tracking-tight text-slate-900">Forgot your password?</h2>
        <p className="mt-1.5 text-sm text-slate-500">
          No worries, we&apos;ll send you reset instructions.
        </p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          id="forgot-email"
          label="Email"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Reset password
        </Button>
      </form>
    </AuthLayout>
  );
}

export default ForgotPasswordPage;
