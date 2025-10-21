export default function Page() {
  const customers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', company: 'Acme Corp' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', company: 'Globex Ltd' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', company: 'Soylent Inc' },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center bg-white p-10">
      <h1 className="text-3xl font-bold mb-8">Customers</h1>

      <table className="min-w-full border border-gray-200 shadow-sm rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Name</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Email</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Company</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {customers.map((customer) => (
            <tr key={customer.id} className="hover:bg-gray-50 transition">
              <td className="px-6 py-4 text-gray-800">{customer.name}</td>
              <td className="px-6 py-4 text-gray-600">{customer.email}</td>
              <td className="px-6 py-4 text-gray-600">{customer.company}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
