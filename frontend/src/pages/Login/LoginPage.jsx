import BrandPanel from "../../components/brand/BrandPanel/BrandPanel.jsx";
import BrandLogo from "../../components/brand/BrandLogo/BrandLogo.jsx";
import LoginForm from "../../features/auth/LoginForm/LoginForm.jsx";
import "./LoginPage.css";

export default function LoginPage() {
  return (
    <div className="login-page">
      <BrandPanel />

      <main className="login-page__main">
        {/* Sirf tablet/phone par dikhta hai (jab left panel hidden ho) */}
        <BrandLogo variant="dark" className="login-page__mobile-logo" />
        <LoginForm />
      </main>
    </div>
  );
}
