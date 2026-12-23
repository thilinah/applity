import { LoginForm } from "spacepress/app";

export const metadata = { title: "Sign in" };

/**
 * The site's own sign-in page (wp-login.php). The app sends people to Sign in
 * with Spacefast directly. The form is for local accounts, as in development.
 */
export default function Login() {
  return (
    <section style={{ maxWidth: "24rem", margin: "4rem auto", padding: "0 1rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>Sign in to Applity</h1>
      <p>
        <a href="/__spacefast/sign-in?return=/curriculum">Sign in with Spacefast</a>
      </p>
      <LoginForm />
    </section>
  );
}
