const SubjectCheckboxes = ({ register, error }) => {
  const subjectsList = [
    { label: "Mathematics", value: "math" },
    { label: "Science", value: "science" },
    { label: "English", value: "english" },
  ];

  return (
    <div>
      <label className="block text-sm font-medium mb-2">
        Subjects Interest
      </label>
      <div
        className={`space-y-2 p-2 rounded ${
          error ? "border border-red-300 bg-red-50/50" : ""
        }`}
      >
        {subjectsList.map((subject, index) => (
          <label key={subject.value} className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              {...register("subjects", index === 0 ? { required: "Select at least one subject" } : {})}
              value={subject.value}
              className="mr-2 rounded text-rose-500 focus:ring-rose-500"
            />
            {subject.label}
          </label>
        ))}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1">{error.message}</p>
      )}
    </div>
  );
};

export default SubjectCheckboxes;