export type HealthResponse = {
  status: string;
  message: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export async function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  // Get that data from Django
  console.log(`Hello: ${API_BASE_URL}`);
  const response = await fetch(`${API_BASE_URL}/api/health/`, {
    signal,
  });
  // Error state
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  // Return successful data
  return response.json();
}
