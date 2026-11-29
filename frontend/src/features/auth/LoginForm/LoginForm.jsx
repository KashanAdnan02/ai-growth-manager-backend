import TextField from "../../../components/ui/TextField/TextField.jsx";
import PasswordField from "../../../components/ui/PasswordField/PasswordField.jsx";
import Checkbox from "../../../components/ui/Checkbox/Checkbox.jsx";
import Button from "../../../components/ui/Button/Button.jsx";
import TextLink from "../../../components/ui/TextLink/TextLink.jsx";
import useLoginForm from "../../../hooks/useLoginForm.js";
import "./LoginForm.css";

export default function LoginForm() {
  const { values, errors, formError, loading, handleChange, handleSubmit } = useLoginForm({
    onSuccess: (result) => console.log("Logged in:", result), // TODO: dashboard par redirect
  });

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <h1 className="login-form__title">Welcome back</h1>
      <p className="login-form__sub">Sign in to your AI Growth Manager workspace.</p>

      <div className="login-form__fields">
        <TextField
          id="email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="you@company.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <PasswordField
          id="password"
          name="password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
      </div>

      <div className="login-form__options">
        <Checkbox name="remember" label="Keep me signed in" checked={values.remember} onChange={handleChange} />
        <TextLink href="#forgot">Forgot password?</TextLink>
      </div>

      {formError && <p className="login-form__error" role="alert">{formError}</p>}

      <Button type="submit" className="login-form__submit" loading={loading}>Sign in</Button>

      <p className="login-form__alt">
        New to AI Growth Manager? <TextLink href="#signup">Create an account</TextLink>
      </p>
    </form>
  );
}
