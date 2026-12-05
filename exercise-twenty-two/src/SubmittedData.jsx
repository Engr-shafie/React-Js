function SubmittedData({ data }) {
  // Haddii aan weli xog la dirin, waxba ha soo bandhigin
  if (!data) return null;

  return (
    <div className="mt-6 bg-green-50 border border-green-300 p-5 rounded-lg shadow-sm">
      <h3 className="text-lg font-bold text-green-800 mb-3">
        Xogta La Diray (Submitted Data):
      </h3>
      <ul className="space-y-2 text-sm text-gray-800">
        <li>
          <span className="font-semibold">Username:</span> {data.username}
        </li>
        <li>
          <span className="font-semibold">Email:</span> {data.email}
        </li>
        <li>
          <span className="font-semibold">Password:</span>{" "}
          {"*".repeat(data.password.length)}
        </li>
        <li>
          <span className="font-semibold">Role:</span> {data.role}
        </li>
        <li>
          <span className="font-semibold">Shuruudaha (Terms):</span>{" "}
          {data.agreeTerms ? "Haa, waa la aqbalay" : "Maya, lama aqbalin"}
        </li>
      </ul>
    </div>
  );
}

export default SubmittedData;