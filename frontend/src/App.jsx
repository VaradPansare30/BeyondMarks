import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/api";

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const data = await checkBackendHealth();

        if (data.server === "running") {
          setBackendStatus("Connected");
        } else {
          setBackendStatus("Unavailable");
        }
      } catch (error) {
        setBackendStatus("Unable to connect");
        console.error("Backend connection failed:", error);
      }
    };

    checkConnection();
  }, []);

  return (
    <main>
      <h1>AI-Powered Educational Assessment Platform</h1>

      <p>
        Evaluate conceptual understanding, not just exact answers.
      </p>

      <p>Backend Status: {backendStatus}</p>
    </main>
  );
}

export default App;