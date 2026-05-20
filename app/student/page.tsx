export default function StudentDashboard() {
  return (
    <main className="min-h-screen bg-[#f5f5f5] p-4 sm:p-6 lg:p-10">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Student Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back student
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-white border rounded-3xl p-6">
          <h2 className="text-gray-500 text-sm">
            Attendance
          </h2>

          <p className="text-4xl font-bold mt-3">
            92%
          </p>
        </div>

        <div className="bg-white border rounded-3xl p-6">
          <h2 className="text-gray-500 text-sm">
            Assignments
          </h2>

          <p className="text-4xl font-bold mt-3">
            8
          </p>
        </div>

        <div className="bg-white border rounded-3xl p-6">
          <h2 className="text-gray-500 text-sm">
            Performance
          </h2>

          <p className="text-4xl font-bold mt-3">
            A+
          </p>
        </div>
      </div>
    </main>
  );
}