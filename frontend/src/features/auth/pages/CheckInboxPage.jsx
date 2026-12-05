import { useState } from "react";
import AuthLayout from "../../../app/layouts/AuthLayout";
import { Link } from "../../../app/router/RouterProvider";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Button, Icon } from "../../../components";

function CheckInboxPage() {
  const { navigate } = useRouter();
  const [resent, setResent] = useState(false);

  return (
    <AuthLayout>
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-primary">
        <Icon name="mail" size={20} />
      </div>

      <h2 className="text-[26px] font-bold tracking-tight text-slate-900">Check your inbox</h2>
      <p className="mt-1.5 text-sm text-slate-500">
        We sent a verification and password reset link to your email address.
      </p>

      <div className="my-5 rounded-lg border border-border bg-surface px-4 py-3 text-center text-sm font-medium text-text">
        ayesha@meridianlabs.io
      </div>

      <div className="flex flex-col gap-3">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={() => navigate("/auth/reset-password")}
        >
          Open reset link
        </Button>

        <Button
          variant="outline"
          size="md"
          className="w-full"
          onClick={() => setResent(true)}
        >
          {resent ? "Email resent!" : "Resend email"}
        </Button>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        <Link to={ROUTES.AUTH.LOGIN} className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
          <Icon name="arrowLeft" size={13} />
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default CheckInboxPage;
