export default function InvoicesPage() {
  const invoices = [
    { id: 1, customer: 'Alice Johnson', amount: '$1,200.00', status: 'Paid' },
    { id: 2, customer: 'Mark Smith', amount: '$980.00', status: 'Pending' },
    { id: 3, customer: 'Sally Kim', amount: '$2,350.00', status: 'Paid' },
  ];

  return (
    <main className="flex min-h-screen flex-col bg-white p-10">
      <h1 className="text-3xl font-bold mb-6">Invoices</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-2 text-left">Customer</th>
              <th className="px-4 py-2 text-left">Amount</th>
              <th className="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{invoice.customer}</td>
                <td className="px-4 py-2">{invoice.amount}</td>
                <td
                  className={`px-4 py-2 font-medium ${
                    invoice.status === 'Paid' ? 'text-green-600' : 'text-yellow-600'
                  }`}
                >
                  {invoice.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
