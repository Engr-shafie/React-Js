import { useState } from "react";

function RegistrationForm({ onFormSubmit }) {
  // Hal state oo maamulaya dhammaan inputs-ka foomka
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "student", // Qiimaha bilowga ah ee select dropdown-ka
    agreeTerms: false,
  });

  // Function-kan wuxuu qabanayaa isbeddel kasta oo ku dhaca inputs-ka
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      // Haddii input-ku yahay checkbox isticmaal 'checked', haddii kale 'value'
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Function-ka dirista foomka (Submit)
  const handleSubmit = (e) => {
    e.preventDefault(); // Ka hortag in boggu refresh garoobo
    onFormSubmit(formData); // U dir xogta App.jsx
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md space-y-4"
    >
      <h2 className="text-xl font-bold text-gray-800 border-b pb-2">
        Diiwaangelin (User Form)
      </h2>

      {/* Username */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Username
        </label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
          placeholder="Geli magacaaga..."
          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="tusaale@gmail.com"
          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          placeholder="********"
          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Select Dropdown */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Doorkaaga (Role)
        </label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md p-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="student">Arday (Student)</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
        </select>
      </div>

      {/* Checkbox */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="agreeTerms"
          name="agreeTerms"
          checked={formData.agreeTerms}
          onChange={handleChange}
          className="w-4 h-4 text-blue-600 rounded"
        />
        <label htmlFor="agreeTerms" className="text-sm text-gray-700">
          Waan aqbalay shuruudaha (Terms & Conditions)
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition"
      >
        Dir Xogta (Submit)
      </button>
    </form>
  );
}

export default RegistrationForm;