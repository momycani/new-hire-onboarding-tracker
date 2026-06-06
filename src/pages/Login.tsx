import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";

function Login() {
  const [email, setEmail] = useState("coordinator@test.com");
  const [password, setPassword] = useState("Test1234!");

  const navigate = useNavigate();
const [error, setError] = useState("");

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    if (!currentUser?.email) return;

    if (currentUser.email === "coordinator@test.com") {
      navigate("/coordinator");
    } else {
      navigate("/new-hire");
    }
  });

  return () => unsubscribe();
}, [navigate]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setError("");

  try {
    await signInWithEmailAndPassword(auth, email, password);

    if (email === "coordinator@test.com") {
      navigate("/coordinator");
    } else {
      navigate("/new-hire");
    }
  } catch (err) {
    console.error(err);
    setError("Login failed. Please check your email and password.");
  }
}
 

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>New Hire Onboarding Tracker</h1>
        <p>Sign in as a coordinator or new hire.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit">Sign in</button>
        </form>

        <div className="demo-logins">
          <p>Demo accounts:</p>
          <button
            type="button"
            onClick={() => {
              setEmail("coordinator@test.com");
              setPassword("Test1234!");
            }}
          >
            Use Coordinator Login
          </button>

          <button
            type="button"
            onClick={() => {
              setEmail("newhire@test.com");
              setPassword("Test1234!");
            }}
          >
            Use New Hire Login
          </button>
        </div>
      </section>
    </main>
  );
}

export default Login;