import { Link, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import CoordinatorDashboard from "./pages/CoordinatorDashboard";
import OnboardeeDetail from "./pages/OnboardeeDetail";
import NewHireChecklist from "./pages/NewHireChecklist";
import SeedData from "./pages/SeedData";
import TestFirebase from "./pages/TestFirebase";
import AuditLog from "./pages/AuditLog";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth } from "./lib/firebase";
import "./App.css";

function App() {

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setAuthLoading(false);
  });

  return () => unsubscribe();
}, []);

const isCoordinator = user?.email === "coordinator@test.com";
const isNewHire = user?.email === "newhire@test.com";

function requireCoordinator(page: React.ReactNode) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isCoordinator) {
    return <Navigate to="/new-hire" replace />;
  }

  return page;
}

async function handleLogout() {
  await signOut(auth);
  window.location.href = "/login";
}

if (authLoading) {
  return (
    <main>
      <p>Checking login status...</p>
    </main>
  );
}

  return (
    <>
      <nav className="app-nav">
  <Link to="/">Home</Link>
  <Link to="/login">Login</Link>

  {isCoordinator && (
    <>
      <Link to="/coordinator">Coordinator</Link>
      <Link to="/coordinator/newhire-001">Detail</Link>
      <Link to="/audit-log">Audit Log</Link>
      <Link to="/test-firebase">Test Firebase</Link>
    </>
  )}

  {isNewHire && <Link to="/new-hire">New Hire</Link>}

  {user && (
    <button className="nav-logout" onClick={handleLogout}>
      Logout
    </button>
  )}
</nav>

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <h1>New Hire Onboarding Tracker</h1>
              <p>
                HR onboarding workflow dashboard for coordinators and new hires.
              </p>
            </main>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route
  path="/coordinator"
  element={requireCoordinator(<CoordinatorDashboard />)}
/>

<Route
  path="/coordinator/:id"
  element={requireCoordinator(<OnboardeeDetail />)}
/>

<Route
  path="/audit-log"
  element={requireCoordinator(<AuditLog />)}
/>

<Route
  path="/seed"
  element={requireCoordinator(<SeedData />)}
/>

<Route
  path="/test-firebase"
  element={requireCoordinator(<TestFirebase />)}
/>

        <Route
  path="/new-hire"
  element={user ? <NewHireChecklist /> : <Navigate to="/login" replace />}
/>

        <Route
  path="/seed"
  element={isCoordinator ? <SeedData /> : <Navigate to="/login" replace />}
/>

<Route
  path="/test-firebase"
  element={isCoordinator ? <TestFirebase /> : <Navigate to="/login" replace />}
/>

      </Routes>
    </>
  );
}

export default App;