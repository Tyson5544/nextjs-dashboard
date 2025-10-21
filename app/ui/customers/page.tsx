export default function Page() {
  return (
    <main className="flex min-h-screen flex-col bg-white p-8">
      <h1 className="text-3xl font-bold mb-6">Customers</h1>

      <p className="text-gray-700 mb-6">
        Here you can manage your customers, view their details, and track activity.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="rounded-lg border border-gray-200 p-4 shadow-sm">
          <h2 className="font-semibold text-lg">John Doe</h2>
          <p className="text-gray-500">john@example.com</p>
        </div>

        <div className="rounded-lg border border-gray-200 p-4 shadow-sm">
          <h2 className="font-semibold text-lg">Jane Smith</h2>
          <p className="text-gray-500">jane@example.com</p>
        </div>

        <div className="rounded-lg border border-gray-200 p-4 shadow-sm">
          <h2 className="font-semibold text-lg">Michael Brown</h2>
          <p className="text-gray-500">michael@example.com</p>
        </div>
      </div>
    </main>
  );
}
