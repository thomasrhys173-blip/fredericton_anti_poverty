import { useEffect, useState } from "react";
import "./App.css";
import { getHealth, type HealthResponse } from "./features/health/healthApi";
import HealthStatus from "./features/health/HealthStatus";

type ErrorMsg = string | null;

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<ErrorMsg | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    // Check health of Api before continue with app
    getHealth(controller.signal)
      .then(setHealth)
      .catch((err: unknown) => {
        const errorMessage =
          err instanceof Error ? err.message : "Uh Oh, something went wrong!";
        setError(errorMessage);
      });
  }, []);

  if (error) {
    return <p>Connection error: {error}</p>;
  }

  if (!health) {
    return <p>Loading...</p>;
  }

  return (
    <main>
      <h1>Fredericton Anti-Poverty</h1>

      <HealthStatus health={health} />
    </main>
  );
}

export default App;
