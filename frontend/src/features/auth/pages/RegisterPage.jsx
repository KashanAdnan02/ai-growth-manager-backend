import { useState } from "react";
import AuthLayout from "../../../app/layouts/AuthLayout";
import { Link } from "../../../app/router/RouterProvider";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Button, Checkbox, Input } from "../../../components";

function RegisterPage() {
  const { navigate } = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/auth/check-inbox");
  };

  return (
    <AuthLayout>
      <div className="mb-6">
        <h2 className="text-[26px] font-bold tracking-tight text-slate-900">Create your account</h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Start building your AI-powered brand presence.
        </p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          id="reg-name"
          label="Full name"
          placeholder="Ayesha Khan"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <Input
          id="reg-email"
          label="Work email"
          type="email"
          placeholder="ayesha@meridianlabs.io"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          id="reg-workspace"
          label="Workspace / Company name"
          placeholder="Meridian Labs"
          value={workspace}
          onChange={(e) => setWorkspace(e.target.value)}
          required
        />

        <Input
          id="reg-password"
          label="Password"
          type="password"
          placeholder="Create a strong password"
          hint="At least 8 characters with 1 number and 1 symbol."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Checkbox
          id="reg-terms"
          label="I agree to the Terms of Service and Privacy Policy"
          checked={agreed}
          onChange={setAgreed}
        />

        <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-slate-500">
        Already have an account?{" "}
        <Link to={ROUTES.AUTH.LOGIN} className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default RegisterPage;
