"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ClientDashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const stored = localStorage.getItem("user");

    if (!token || !stored) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(stored));
    fetchData(token);
  }, []);

  async function fetchData(token) {
    try {
      const [accRes, txRes] = await Promise.all([
        fetch("https://banka-api-2eq3.onrender.com/api/accounts/my", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("https://banka-api-2eq3.onrender.com/api/transactions/my", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const accData = await accRes.json();
      const txData = await txRes.json();

      setAccounts(accData.accounts || []);
      setTransactions(txData.transactions || []);
    } catch (err) {
      console.error("Failed to load data", err);
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f1117]">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1117] text-white">

      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-4 bg-[#1a1d27] border-b border-gray-800">
        <h1 className="text-xl font-bold text-[#494D5F]">BANKA</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">
            {user?.firstName} {user?.lastName}
          </span>
          <button
            onClick={handleLogout}
            className="text-sm text-red-400 hover:text-red-300 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">

        {/* Accounts */}
        <h2 className="text-lg font-semibold mb-4">My Accounts</h2>

        {accounts.length === 0 ? (
          <p className="text-gray-500 text-sm mb-8">No accounts yet. A cashier will open one for you.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {accounts.map((acc) => (
              <div key={acc.id} className="bg-[#1a1d27] rounded-xl p-5 border border-gray-800">
                <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">{acc.type}</p>
                <p className="text-2xl font-bold text-white">
                  {Number(acc.balance).toLocaleString()} <span className="text-sm text-gray-400">RWF</span>
                </p>
                <p className="text-gray-500 text-xs mt-2">#{acc.accountNumber}</p>
                <span className={`text-xs mt-2 inline-block px-2 py-0.5 rounded-full ${
                  acc.status === "ACTIVE"
                    ? "bg-green-500/10 text-green-400"
                    : "bg-yellow-500/10 text-yellow-400"
                }`}>
                  {acc.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Transactions */}
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>

        {transactions.length === 0 ? (
          <p className="text-gray-500 text-sm">No transactions yet.</p>
        ) : (
          <div className="bg-[#1a1d27] rounded-xl border border-gray-800 overflow-hidden">
            {transactions.map((tx, i) => (
              <div
                key={tx.id}
                className={`flex items-center justify-between px-5 py-4 ${
                  i !== transactions.length - 1 ? "border-b border-gray-800" : ""
                }`}
              >
                <div>
                  <p className="text-sm text-white capitalize">{tx.type.toLowerCase()}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {new Date(tx.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <p className={`text-sm font-semibold ${
                  tx.type === "DEPOSIT" ? "text-green-400" : "text-red-400"
                }`}>
                  {tx.type === "DEPOSIT" ? "+" : "-"}{Number(tx.amount).toLocaleString()} RWF
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
