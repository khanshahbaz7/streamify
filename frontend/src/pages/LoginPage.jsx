import { useState } from "react";
import { Link } from "react-router";
import useLogin from "../hooks/useLogin";
import AuthShell from "../components/layout/AuthShell";
import { Button } from "../components/ui/Button";
import { Field, FormError, Input, PasswordInput } from "../components/ui/Input";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { error, isPending, loginMutation } = useLogin();

  const handleSubmit = (event) => {
    event.preventDefault();
    loginMutation({ email: email.trim(), password });
  };

  const errorMessage =
    error?.response?.data?.message || error?.message || null;

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to pick up your conversations where you left off."
      footer={
        <>
          New to Streamify?{" "}
          <Link to="/signup" className="font-medium text-accent-strong hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormError>{errorMessage}</FormError>

        <Field label="Email" htmlFor="login-email">
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </Field>

        <Field label="Password" htmlFor="login-password">
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            placeholder="Your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </Field>

        <Button type="submit" fullWidth size="lg" loading={isPending}>
          {isPending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </AuthShell>
  );
};

export default LoginPage;
