import { useState } from "react";
import RegistrationForm from "./RegistrationForm.jsx";
import SubmittedData from "./SubmittedData.jsx";

function App() {
  const [submittedUser, setSubmittedUser] = useState(null);

  const handleFormSubmit = (data) => {
    setSubmittedUser(data);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <RegistrationForm onFormSubmit={handleFormSubmit} />
        <SubmittedData data={submittedUser} />
      </div>
    </div>
  );
}

export default App;