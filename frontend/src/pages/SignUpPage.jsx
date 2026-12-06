import { useState } from "react";
import { Link } from "react-router";
import useSignup from "../hooks/useSignup";
import AuthShell from "../components/layout/AuthShell";
import { Button } from "../components/ui/Button";
import { Field, FormError, Input, PasswordInput } from "../components/ui/Input";

const SignUpPage = () => {
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const { isPending, error, signupMutation } = useSignup();

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    signupMutation({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      password: form.password,
    });
  };

  const errorMessage =
    error?.response?.data?.message || error?.message || null;

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join a community that practices languages through real conversations."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-accent-strong hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormError>{errorMessage}</FormError>

        <Field label="Full name" htmlFor="signup-name">
          <Input
            id="signup-name"
            autoComplete="name"
            placeholder="Jim Halpert"
            value={form.fullName}
            onChange={update("fullName")}
            required
          />
        </Field>

        <Field label="Email" htmlFor="signup-email">
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={update("email")}
            required
          />
        </Field>

        <Field
          label="Password"
          htmlFor="signup-password"
          hint="At least 6 characters."
        >
          <PasswordInput
            id="signup-password"
            autoComplete="new-password"
            placeholder="Create a password"
            minLength={6}
            value={form.password}
            onChange={update("password")}
            required
          />
        </Field>

        <Button type="submit" fullWidth size="lg" loading={isPending}>
          {isPending ? "Creating account…" : "Create account"}
        </Button>

        <p className="text-caption text-content-secondary">
          By creating an account you agree to keep conversations respectful.
        </p>
      </form>
    </AuthShell>
  );
};

export default SignUpPage;
