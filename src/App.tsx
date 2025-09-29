import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PractitionerPatientPage from "@/components/PractitionerPatientPage";
import PractitionerPage from "@/components/PractitionerPage";
import PatientPage from "@/components/PatientPage";
import { TranscriptionTest } from "@/components/TranscriptionTest";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PractitionerPatientPage />} />
        <Route path="/practitioner" element={<PractitionerPage />} />
        <Route path="/patient" element={<PatientPage />} />
        <Route path="/test" element={<TranscriptionTest />} />
      </Routes>
    </Router>
  );
}

export default App
