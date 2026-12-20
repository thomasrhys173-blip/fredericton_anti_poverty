import { useEffect, useState } from "react";
import "./App.css";
import { getHealth, type HealthResponse } from "./features/health/healthApi";
import HealthStatus from "./features/health/HealthStatus";
import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";

type ErrorMsg = string | null;

const App = () => {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<ErrorMsg | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getHealth(controller.signal)
      .then((newHealth) => {
        setHealth(newHealth);
        setError(null);
      })
      .catch((err: unknown) => {
        const errorMessage =
          err instanceof Error ? err.message : "Uh Oh, something went wrong!";

        setError(errorMessage);
      });

    return () => controller.abort();
  }, []);

  return (
    <>
      <SiteHeader />

      <main>
        <Hero />

        {error && <p>Connection error: {error}</p>}

        {!error && !health && <p>Loading...</p>}

        {health && <HealthStatus health={health} />}
      </main>
    </>
  );
};

export default App;
