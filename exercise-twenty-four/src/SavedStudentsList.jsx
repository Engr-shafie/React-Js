const SavedStudentsList = ({ students, onClear }) => {
  if (students.length === 0) return null;

  return (
    <div className="mt-8 pt-4 border-t border-gray-200">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-semibold text-gray-700">
          Saved Registrations ({students.length})
        </h3>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-red-500 hover:underline"
        >
          Clear All
        </button>
      </div>
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {students.map((student, index) => (
          <div key={index} className="p-2 bg-gray-50 rounded border text-xs">
            <p className="font-bold">{student.studentName} (Grade {student.gradeLevel})</p>
            <p className="text-gray-600">{student.email}</p>
            <p className="text-rose-600 capitalize">
              Subjects: {Array.isArray(student.subjects) ? student.subjects.join(", ") : student.subjects}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedStudentsList;