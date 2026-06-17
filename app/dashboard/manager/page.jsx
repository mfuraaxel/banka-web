"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ManagerDashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [accounts, setAccounts] = useState([]);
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
      const [usersRes, accountsRes] = await Promise.all([
        fetch("https://banka-api-2eq3.onrender.com/api/manager/users", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("https://banka-api-2eq3.onrender.com/api/manager/accounts", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const usersData = await usersRes.json();
      const accountsData = await accountsRes.json();

      setUsers(usersData.users || []);
      setAccounts(accountsData.accounts || []);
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
          <span className="text-gray-400 text-sm">Manager — {user?.firstName}</span>
          <button
            onClick={handleLogout}
            className="text-sm text-red-400 hover:text-red-300 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-[#1a1d27] rounded-xl p-5 border border-gray-800">
            <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Total Users</p>
            <p className="text-3xl font-bold text-white">{users.length}</p>
          </div>
          <div className="bg-[#1a1d27] rounded-xl p-5 border border-gray-800">
            <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Total Accounts</p>
            <p className="text-3xl font-bold text-white">{accounts.length}</p>
          </div>
        </div>

        {/* Users table */}
        <h2 className="text-lg font-semibold mb-4">All Users</h2>
        <div className="bg-[#1a1d27] rounded-xl border border-gray-800 overflow-hidden mb-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase">
                <th className="text-left px-5 py-3">Name</th>
                <th className="text-left px-5 py-3">Email</th>
                <th className="text-left px-5 py-3">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-5 py-4 text-gray-500">No users found.</td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="border-b border-gray-800 last:border-0">
                    <td className="px-5 py-3 text-white">{u.firstName} {u.lastName}</td>
                    <td className="px-5 py-3 text-gray-400">{u.email}</td>
                    <td className="px-5 py-3">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#494D5F]/10 text-[#494D5F]">
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Accounts table */}
        <h2 className="text-lg font-semibold mb-4">All Accounts</h2>
        <div className="bg-[#1a1d27] rounded-xl border border-gray-800 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase">
                <th className="text-left px-5 py-3">Account No.</th>
                <th className="text-left px-5 py-3">Owner</th>
                <th className="text-left px-5 py-3">Balance</th>
                <th className="text-left px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {accounts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-4 text-gray-500">No accounts found.</td>
                </tr>
              ) : (
                accounts.map((acc) => (
                  <tr key={acc.id} className="border-b border-gray-800 last:border-0">
                    <td className="px-5 py-3 text-gray-400">#{acc.accountNumber}</td>
                    <td className="px-5 py-3 text-white">{acc.owner?.firstName} {acc.owner?.lastName}</td>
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
