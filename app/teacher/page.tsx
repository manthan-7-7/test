export default function TeacherDashboard() {
  return (
    <main className="min-h-screen bg-[#f5f5f5] p-4 sm:p-6 lg:p-10">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Teacher Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage classes and students
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-white border rounded-3xl p-6">
          <h2 className="text-gray-500 text-sm">
            Total Students
          </h2>

          <p className="text-4xl font-bold mt-3">
            56
          </p>
        </div>

        <div className="bg-white border rounded-3xl p-6">
          <h2 className="text-gray-500 text-sm">
            Assignments
          </h2>

          <p className="text-4xl font-bold mt-3">
            14
          </p>
        </div>

        <div className="bg-white border rounded-3xl p-6">
          <h2 className="text-gray-500 text-sm">
            Active Classes
          </h2>

          <p className="text-4xl font-bold mt-3">
            6
          </p>
        </div>
      </div>
    </main>
  );
}