const GradeSelect = ({ register, error }) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">Grade Level</label>
      <select
        {...register("gradeLevel", {
          required: "Please select a grade",
        })}
        className={`w-full p-2 border rounded bg-white focus:outline-none focus:ring-2 ${
          error
            ? "border-red-500 bg-red-50 focus:ring-red-200"
            : "border-gray-300 focus:ring-blue-200"
        }`}
      >
        <option value="">Select Grade</option>
        <option value="9">Grade 9</option>
        <option value="10">Grade 10</option>
        <option value="11">Grade 11</option>
        <option value="12">Grade 12</option>
      </select>
      {error && (
        <p className="text-red-500 text-sm mt-1">{error.message}</p>
      )}
    </div>
  );
};

export default GradeSelect;