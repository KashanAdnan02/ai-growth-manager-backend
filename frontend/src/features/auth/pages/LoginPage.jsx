import { useState } from "react";
import AuthLayout from "../../../app/layouts/AuthLayout";
import { Link } from "../../../app/router/RouterProvider";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Button, Checkbox, Input } from "../../../components";

function LoginPage() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState("ayesha@meridianlabs.io");
  const [password, setPassword] = useState("••••••••••••");
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(ROUTES.DASHBOARD);
  };

  return (
    <AuthLayout>
      <div className="mb-6">
        <h2 className="text-[26px] font-bold tracking-tight text-slate-900">Welcome back</h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Sign in to your AI Growth Manager workspace.
        </p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          id="login-email"
          label="Email"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          id="login-password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="flex items-center justify-between gap-2">
          <Checkbox
            id="login-remember"
            label="Remember me for 30 days"
            checked={remember}
            onChange={setRemember}
          />
          <Link to={ROUTES.AUTH.FORGOT_PASSWORD} className="text-[13px] font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-slate-500">
        Don&apos;t have an account?{" "}
        <Link to={ROUTES.AUTH.REGISTER} className="font-semibold text-primary hover:underline">
          Create one
        </Link>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
