import { useState } from "react";
import "./App.css";
import StartPage from "./pages/StartPage";
import AssessmentPage from "./pages/AssessmentPage";

function App() {
  const [assessmentStarted, setAssessmentStarted] = useState(false);

  return (
    <>
      {assessmentStarted ? (
        <AssessmentPage />
      ) : (
        <StartPage onStart={() => setAssessmentStarted(true)} />
      )}
    </>
  );
}

export default App;
