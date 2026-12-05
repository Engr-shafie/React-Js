const TextInput = ({ label, name, type = "text", placeholder, register, rules, error }) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name, rules)}
        className={`w-full p-2 border rounded focus:outline-none focus:ring-2 ${
          error
            ? "border-red-500 bg-red-50 focus:ring-red-200"
            : "border-gray-300 focus:ring-blue-200"
        }`}
      />
      {error && (
        <p className="text-red-500 text-sm mt-1">{error.message}</p>
      )}
    </div>
  );
};

export default TextInput;