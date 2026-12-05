import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import TextInput from "./TextInput";
import GradeSelect from "./GradeSelect";
import SubjectCheckboxes from "./SubjectCheckboxes";
import SavedStudentsList from "./SavedStudentsList";

const StudentRegistration = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [savedStudents, setSavedStudents] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Real-time validation as user types
  });

  // Load saved data from localStorage on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("registeredStudents") || "[]");
    setSavedStudents(stored);
  }, []);

  const onSubmit = (data) => {
    setIsLoading(true);

    setTimeout(() => {
      console.log("Form submitted:", data);

      // Save to localStorage
      const updatedList = [...savedStudents, data];
      localStorage.setItem("registeredStudents", JSON.stringify(updatedList));
      setSavedStudents(updatedList);

      alert("Registration successful!\n" + JSON.stringify(data, null, 2));
      setIsLoading(false);
      reset();
    }, 800);
  };

  const handleClearStorage = () => {
    localStorage.removeItem("registeredStudents");
    setSavedStudents([]);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Student Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Student Name */}
        <TextInput
          label="Student Name"
          name="studentName"
          placeholder="Enter full name"
          register={register}
          error={errors.studentName}
          rules={{
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
            pattern: {
              value: /^[A-Za-z\s]+$/,
              message: "Only letters and spaces are allowed",
            },
          }}
        />

        {/* Email */}
        <TextInput
          label="Email"
          name="email"
          type="email"
          placeholder="example@domain.com"
          register={register}
          error={errors.email}
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email format",
            },
          }}
        />

        {/* Grade Level */}
        <GradeSelect register={register} error={errors.gradeLevel} />

        {/* Subjects Interest */}
        <SubjectCheckboxes register={register} error={errors.subjects} />

        {/* Buttons (Submit & Reset) */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-rose-500 text-white py-2.5 rounded font-medium hover:bg-rose-600 transition disabled:opacity-50"
          >
            {isLoading ? "Registering..." : "Register"}
          </button>

          <button
            type="button"
            onClick={() => reset()}
            className="px-4 py-2.5 bg-gray-200 text-gray-700 rounded font-medium hover:bg-gray-300 transition"
          >
            Reset
          </button>
        </div>
      </form>

      {/* Saved Students List */}
      <SavedStudentsList students={savedStudents} onClear={handleClearStorage} />
    </div>
  );
};

export default StudentRegistration;