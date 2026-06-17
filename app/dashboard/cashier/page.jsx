"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CashierDashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newAccountEmail, setNewAccountEmail] = useState("");
  const [newAccountType, setNewAccountType] = useState("savings");
  const [createMsg, setCreateMsg] = useState("");

  const [selectedAccount, setSelectedAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [txType, setTxType] = useState("deposit");
  const [txMsg, setTxMsg] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const stored = localStorage.getItem("user");

    if (!token || !stored) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(stored));
    fetchAccounts(token);
  }, []);

  async function fetchAccounts(token) {
    try {
      const res = await fetch("https://banka-api-2eq3.onrender.com/api/accounts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAccounts(data.accounts || []);
    } catch (err) {
      console.error("Failed to load accounts", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateAccount() {
    setCreateMsg("");
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("https://banka-api-2eq3.onrender.com/api/accounts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email: newAccountEmail, type: newAccountType }),
      });

      const data = await res.json();

      if (!res.ok) {
        setCreateMsg(data.message || "Failed to create account.");
        return;
      }

      setCreateMsg("Account created successfully.");
      setNewAccountEmail("");
      fetchAccounts(token);
    } catch (err) {
      setCreateMsg("Could not reach the server.");
    }
  }

  async function handleTransaction() {
    setTxMsg("");
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`https://banka-api-2eq3.onrender.com/api/transactions/${txType}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ accountNumber: selectedAccount, amount: parseFloat(amount) }),
      });

      const data = await res.json();

      if (!res.ok) {
        setTxMsg(data.message || "Transaction failed.");
        return;
      }

      setTxMsg(`${txType} successful.`);
      setAmount("");
      fetchAccounts(token);
    } catch (err) {
      setTxMsg("Could not reach the server.");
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

      <div className="flex items-center justify-between px-8 py-4 bg-[#1a1d27] border-b border-gray-800">
        <h1 className="text-xl font-bold text-[#494D5F]">BANKA</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">Cashier — {user?.firstName}</span>
          <button onClick={handleLogout} className="text-sm text-red-400 hover:text-red-300 transition-colors">
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">

        <div className="bg-[#1a1d27] rounded-xl p-6 border border-gray-800">
          <h2 className="text-lg font-semibold mb-4">Open New Account</h2>

          {createMsg && (
            <div className={`mb-4 text-sm px-4 py-3 rounded-lg ${
              createMsg.includes("success")
                ? "bg-green-500/10 border border-green-500/30 text-green-400"
                : "bg-red-500/10 border border-red-500/30 text-red-400"
            }`}>
              {createMsg}
            </div>
          )}

          <label className="block text-gray-400 text-sm mb-1">Client Email</label>
          <input
            type="email"
            value={newAccountEmail}
            onChange={(e) => setNewAccountEmail(e.target.value)}
            placeholder="client@example.com"
            className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm mb-4 focus:outline-none focus:border-[#494D5F] transition-colors"
          />

          <label className="block text-gray-400 text-sm mb-1">Account Type</label>
          <select
            value={newAccountType}
            onChange={(e) => setNewAccountType(e.target.value)}
            className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm mb-4 focus:outline-none focus:border-[#494D5F] transition-colors"
          >
            <option value="savings">Savings</option>
            <option value="current">Current</option>
          </select>

          <button
            onClick={handleCreateAccount}
            className="w-full bg-[#494D5F] hover:bg-[#3a3d4e] text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Create Account
          </button>
        </div>

        <div className="bg-[#1a1d27] rounded-xl p-6 border border-gray-800">
          <h2 className="text-lg font-semibold mb-4">Deposit / Withdraw</h2>

          {txMsg && (
            <div className={`mb-4 text-sm px-4 py-3 rounded-lg ${
              txMsg.includes("success")
                ? "bg-green-500/10 border border-green-500/30 text-green-400"
                : "bg-red-500/10 border border-red-500/30 text-red-400"
            }`}>
              {txMsg}
            </div>
          )}

          <label className="block text-gray-400 text-sm mb-1">Account Number</label>
          <input
            type="text"
            value={selectedAccount}
            onChange={(e) => setSelectedAccount(e.target.value)}
            placeholder="e.g. 1000000001"
            className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm mb-4 focus:outline-none focus:border-[#494D5F] transition-colors"
          />

          <label className="block text-gray-400 text-sm mb-1">Amount (RWF)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="50000"
            className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm mb-4 focus:outline-none focus:border-[#494D5F] transition-colors"
          />

          <label className="block text-gray-400 text-sm mb-1">Type</label>
          <select
            value={txType}
            onChange={(e) => setTxType(e.target.value)}
            className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm mb-4 focus:outline-none focus:border-[#494D5F] transition-colors"
          >
            <option value="deposit">Deposit</option>
            <option value="withdraw">Withdraw</option>
          </select>

          <button
            onClick={handleTransaction}
            className="w-full bg-[#494D5F] hover:bg-[#3a3d4e] text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Submit
          </button>
        </div>

        <div className="md:col-span-2 bg-[#1a1d27] rounded-xl border border-gray-800 overflow-hidden">
          <h2 className="text-lg font-semibold px-5 py-4 border-b border-gray-800">All Accounts</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase">
                <th className="text-left px-5 py-3">Account No.</th>
                <th className="text-left px-5 py-3">Owner</th>
                <th className="text-left px-5 py-3">Type</th>
                <th className="text-left px-5 py-3">Balance</th>
                <th className="text-left px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {accounts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-4 text-gray-500">No accounts found.</td>
                </tr>
              ) : (
                accounts.map((acc) => (
                  <tr key={acc.id} className="border-b border-gray-800 last:border-0">
                    <td className="px-5 py-3 text-gray-400">#{acc.accountNumber}</td>
                    <td className="px-5 py-3 text-white">{acc.owner?.firstName} {acc.owner?.lastName}</td>
                    <td className="px-5 py-3 text-gray-400 capitalize">{acc.type}</td>
                    <td className="px-5 py-3 text-white">{Number(acc.balance).toLocaleString()} RWF</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        acc.status === "ACTIVE"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-yellow-500/10 text-yellow-400"
                      }`}>
                        {acc.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
