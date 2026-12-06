import { useState } from "react";
import AuthLayout from "../../../app/layouts/AuthLayout";
import { Link } from "../../../app/router/RouterProvider";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Button, Icon, Input } from "../../../components";

function ResetPasswordPage() {
  const { navigate } = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const hasLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(ROUTES.AUTH.LOGIN);
  };

  return (
    <AuthLayout>
      <div className="mb-6">
        <h2 className="text-[26px] font-bold tracking-tight text-slate-900">Set a new password</h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Your new password must be different from previously used passwords.
        </p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          id="new-password"
          label="New password"
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Input
          id="confirm-password"
          label="Confirm password"
          type="password"
          placeholder="Re-enter new password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={confirm && confirm !== password ? "Passwords do not match" : ""}
          required
        />

        <ul className="flex flex-col gap-1.5 text-xs text-muted">
          <li className={`flex items-center gap-2 ${hasLength ? "text-emerald-600 font-medium" : ""}`}>
            <Icon name="check" size={13} /> At least 8 characters
          </li>
          <li className={`flex items-center gap-2 ${hasNumber ? "text-emerald-600 font-medium" : ""}`}>
            <Icon name="check" size={13} /> Contains at least 1 number
          </li>
          <li className={`flex items-center gap-2 ${hasSymbol ? "text-emerald-600 font-medium" : ""}`}>
            <Icon name="check" size={13} /> Contains at least 1 special character
          </li>
        </ul>

        <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
          Reset password
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-muted">
        <Link to={ROUTES.AUTH.LOGIN} className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
          <Icon name="arrowLeft" size={13} />
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default ResetPasswordPage;
