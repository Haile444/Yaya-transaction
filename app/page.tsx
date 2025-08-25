"use client";

import { useState, useEffect } from "react";

type Transaction = {
  id: string;
  sender: string;
  receiver: string;
  amount: number;
  currency: string;
  cause: string;
  createdAt: string;
};

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [accountName, setAccountName] = useState("");

  // Fetch transactions
  useEffect(() => {
    fetch(`/api/transactions/find-by-user?p=${page}`)
      .then((res) => res.json())
      .then((data) => {
        // Use data.transactions array
        setTransactions(data.transactions || []);
      })
      .catch((err) => {
        console.error("Failed to fetch transactions:", err);
        setTransactions([]);
      });
  }, [page]);

  // Search handler
  const handleSearch = async () => {
    try {
      const res = await fetch("/api/transactions/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setTransactions(data.transactions || []); // <-- fix here
      setPage(1);
    } catch (err) {
      console.error("Search failed:", err);
      setTransactions([]);
    }
  };

  // Determine if incoming
  const isIncoming = (tx: Transaction) => {
    if (tx.sender === tx.receiver) return true; // top-up
    return tx.receiver === accountName;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Navbar */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">YaYa Wallet Dashboard</h1>
        <div>
          <input
            type="text"
            placeholder="Current Account Name"
            className="border px-2 py-1 rounded mr-2"
            value={accountName}
            onChange={(e) => setAccountName(e.target.value)}
          />
        </div>
      </header>

      {/* Search */}
      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Search sender, receiver, cause, ID"
          className="flex-1 border px-2 py-1 rounded mr-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {/* Transaction table */}
      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                ID
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Sender
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Receiver
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Amount
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Currency
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Cause
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Created At
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className={
                  isIncoming(tx)
                    ? "bg-green-50 hover:bg-green-100"
                    : "bg-red-50 hover:bg-red-100"
                }
              >
                <td className="px-4 py-2 text-sm">{tx.id}</td>
                <td className="px-4 py-2 text-sm">{tx.sender}</td>
                <td className="px-4 py-2 text-sm">{tx.receiver}</td>
                <td className="px-4 py-2 text-sm">{tx.amount}</td>
                <td className="px-4 py-2 text-sm">{tx.currency}</td>
                <td className="px-4 py-2 text-sm">{tx.cause}</td>
                <td className="px-4 py-2 text-sm">{tx.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-4 space-x-2">
        <button
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          Prev
        </button>
        <span className="px-3 py-1 bg-gray-100 rounded">{page}</span>
        <button
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
