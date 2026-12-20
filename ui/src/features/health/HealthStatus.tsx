import type { HealthResponse } from "./healthApi";

type HealthStatusProps = {
  health: HealthResponse;
};

function HealthStatus({ health }: HealthStatusProps) {
  return (
    <section>
      <h2>API Connection</h2>

      <p>Status: {health.status}</p>
      <p>{health.message}</p>
    </section>
  );
}

export default HealthStatus;
