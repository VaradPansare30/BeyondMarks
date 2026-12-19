import { useState } from "react";
import "./App.css";
import api from "./services/api";

import StartPage from "./pages/StartPage";
import AssessmentPage from "./pages/AssessmentPage";

function App() {
  const [assessmentToken, setAssessmentToken] = useState(
    localStorage.getItem("assessmentToken")
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startAssessment = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.post("/assessment/start");

      const token = response.data.assessmentToken;

      localStorage.setItem("assessmentToken", token);
      setAssessmentToken(token);
    } catch (err) {
      console.error("Failed to start assessment:", err);
      setError("Unable to start assessment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const exitAssessment = () => {
    localStorage.removeItem("assessmentToken");
    localStorage.removeItem(`currentQuestionIndex_${assessmentToken}`);
    setAssessmentToken(null);
  };

  if (assessmentToken) {
    return (
      <AssessmentPage
        key={assessmentToken}
        assessmentToken={assessmentToken}
        onRetake={startAssessment}
        onExit={exitAssessment}
        retakeLoading={loading}
        retakeError={error}
      />
    );
  }

  return (
    <StartPage
      onStart={startAssessment}
      loading={loading}
      error={error}
    />
  );
}

export default App;