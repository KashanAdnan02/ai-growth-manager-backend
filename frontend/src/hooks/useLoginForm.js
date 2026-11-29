import { useState } from "react";
import { validateEmail, validatePassword } from "../utils/validators.js";
import { login } from "../services/authService.js";

/** Login form ka saara logic (state, validation, submit) yahan hai; UI mein kuch nahi. */
export default function useLoginForm({ onSuccess } = {}) {
  const [values, setValues] = useState({ email: "", password: "", remember: true });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
    if (formError) setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {
      email: validateEmail(values.email),
      password: validatePassword(values.password),
    };
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;

    try {
      setLoading(true);
      const result = await login(values);
      onSuccess?.(result);
    } catch (err) {
      setFormError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { values, errors, formError, loading, handleChange, handleSubmit };
}
