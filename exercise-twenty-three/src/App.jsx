import { useState, useEffect } from 'react';
import { FormInput } from './FormInput.jsx';
import { SuccessModal } from './SuccessModal.jsx';

function App() {
  // Bonus Challenge #1: Load from localStorage if available
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('dev_app_form');
    return saved ? JSON.parse(saved) : {
      fullName: "",
      email: "",
      role: "",
      experience: "",
      skills: [],
      agreeToTerms: false,
      notifications: false
    };
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const roles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "UI/UX Designer",
    "Product Manager"
  ];

  const skillOptions = [
    "React", "JavaScript", "TypeScript", "Node.js",
    "Python", "Java", "UI Design", "API Development"
  ];

  // Save to localStorage on change (Bonus #1)
  useEffect(() => {
    localStorage.setItem('dev_app_form', JSON.stringify(formData));
  }, [formData]);

  const validateField = (name, value) => {
    let error = "";
    if (name === 'fullName') {
      if (!value.trim()) error = "Full name is required";
      else if (!/^[a-zA-Z\s]{2,30}$/.test(value)) error = "Please enter a valid name (2-30 characters, letters only)";
    }
    if (name === 'email') {
      if (!value) error = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Please enter a valid email address";
    }
    if (name === 'role' && !value) error = "Please select a role";
    if (name === 'experience') {
      if (!value) error = "Experience is required";
      else if (isNaN(value) || value < 0 || value > 50) error = "Please enter valid years of experience (0-50)";
    }
    if (name === 'skills' && (!value || value.length === 0)) error = "Please select at least one skill";
    if (name === 'agreeToTerms' && !value) error = "You must agree to the terms";
    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setFormData(prev => ({ ...prev, [name]: newValue }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, newValue) }));
  };

  const handleSkillChange = (skill) => {
    const newSkills = formData.skills.includes(skill)
      ? formData.skills.filter(s => s !== skill)
      : [...formData.skills, skill];
    setFormData(prev => ({ ...prev, skills: newSkills }));
    setErrors(prev => ({ ...prev, skills: validateField('skills', newSkills) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) formErrors[key] = error;
    });

    if (Object.keys(formErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate API call loading state (Bonus #3)
      setTimeout(() => {
        setIsSubmitting(false);
        setShowModal(true);
      }, 1500);
    } else {
      setErrors(formErrors);
    }
  };

  // Bonus Challenge #5: Reset form functionality
  const handleReset = () => {
    setFormData({
      fullName: "", email: "", role: "", experience: "",
      skills: [], agreeToTerms: false, notifications: false
    });
    setErrors({});
    localStorage.removeItem('dev_app_form');
  };

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 ring-1 ring-zinc-900/5">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-zinc-900">Developer Application Form</h2>
          <button 
            type="button" 
            onClick={handleReset}
            className="text-xs text-zinc-500 hover:text-rose-600 underline font-medium"
          >
            Reset Form
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormInput
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            error={errors.fullName}
            icon={() => <span>👤</span>}
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            icon={() => <span>✉️</span>}
          />

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={`block w-full rounded-lg border ${
                errors.role ? 'border-red-300 ring-red-500 bg-red-50/30' : 'border-zinc-300 ring-blue-500'
              } px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2`}
            >
              <option value="">Select a role</option>
              {roles.map(role => <option key={role} value={role}>{role}</option>)}
            </select>
            {errors.role && <p className="mt-1 text-xs text-red-600">⚠️ {errors.role}</p>}
          </div>

          <FormInput
            label="Years of Experience"
            name="experience"
            type="number"
            min="0"
            max="50"
            value={formData.experience}
            onChange={handleChange}
            error={errors.experience}
            icon={() => <span>⏳</span>}
          />

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">Skills</label>
            <div className="grid grid-cols-2 gap-3">
              {skillOptions.map(skill => (
                <label key={skill} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.skills.includes(skill)}
                    onChange={() => handleSkillChange(skill)}
                    className="h-4 w-4 rounded border-zinc-300 text-rose-600 focus:ring-rose-500"
                  />
                  <span className="text-xs text-zinc-700">{skill}</span>
                </label>
              ))}
            </div>
            {errors.skills && <p className="mt-1 text-xs text-red-600">⚠️ {errors.skills}</p>}
          </div>

          <div className="space-y-2 pt-2 border-t border-zinc-100">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="h-4 w-4 rounded border-zinc-300 text-rose-600 focus:ring-rose-500"
              />
              <label className="text-xs text-zinc-700">I agree to the terms and conditions</label>
            </div>
            {errors.agreeToTerms && <p className="text-xs text-red-600">⚠️ {errors.agreeToTerms}</p>}

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="notifications"
                checked={formData.notifications}
                onChange={handleChange}
                className="h-4 w-4 rounded border-zinc-300 text-rose-600 focus:ring-rose-500"
              />
              <label className="text-xs text-zinc-700">Receive notifications about new opportunities</label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </>
            ) : 'Submit Application'}
          </button>
        </form>
      </div>

      <SuccessModal 
        isOpen={showModal} 
        onClose={() => { setShowModal(false); handleReset(); }} 
        formData={formData} 
      />
    </div>
  );
}

export default App;