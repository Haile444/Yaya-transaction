"use client";

export default function TransactionTable({ data }: { data: any }) {
  if (!data || data.length === 0) {
    return <p className="p-2">No transactions found.</p>;
  }

  return (
    <table className="w-full border-collapse border border-gray-300 mt-4">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">ID</th>
          <th className="border p-2">Amount</th>
          <th className="border p-2">Date</th>
          <th className="border p-2">Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map((tx: any) => (
          <tr key={tx.id}>
            <td className="border p-2">{tx.id}</td>
            <td className="border p-2">{tx.amount}</td>
            <td className="border p-2">{tx.date}</td>
            <td className="border p-2">{tx.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
