export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
        <h1 className="text-2xl font-bold" style={{color: '#494D5F'}}>BANKA</h1>
        <div className="flex gap-4">
          <a href="/login" className="px-4 py-2 text-gray-600 hover:text-gray-900">Login</a>
          <a href="/signup" className="px-4 py-2 rounded-lg text-white" style={{backgroundColor: '#494D5F'}}>Get Started</a>
        </div>
      </nav>

      {/* hero section */}
      <section className="flex flex-col items-center justify-center text-center px-8 py-24">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">
          Bank of Citizens
        </h2>
        <p className="text-xl text-gray-500 mb-10 max-w-xl">
          A secure, simple, and reliable banking platform built for everyone. Manage your accounts, transfer money, and track your transactions with ease.
        </p>
        <div className="flex gap-4">
          <a href="/signup" className="px-8 py-3 rounded-lg text-white text-lg font-medium" style={{backgroundColor: '#494D5F'}}>
            Open an Account
          </a>
          <a href="/login" className="px-8 py-3 rounded-lg text-gray-700 text-lg font-medium border border-gray-200">
            Sign In
          </a>
        </div>
      </section>

      {/* features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 py-16 bg-gray-50">
        <div className="bg-white p-8 rounded-xl border border-gray-100">
          <div className="w-10 h-10 rounded-lg mb-4" style={{backgroundColor: '#494D5F'}}></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Multiple Accounts</h3>
          <p className="text-gray-500">Open saving and fixed accounts. Manage all your money in one place.</p>
        </div>
        <div className="bg-white p-8 rounded-xl border border-gray-100">
          <div className="w-10 h-10 rounded-lg mb-4" style={{backgroundColor: '#494D5F'}}></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Transfers</h3>
          <p className="text-gray-500">Transfer money between your accounts instantly and securely.</p>
        </div>
        <div className="bg-white p-8 rounded-xl border border-gray-100">
          <div className="w-10 h-10 rounded-lg mb-4" style={{backgroundColor: '#494D5F'}}></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Transactions</h3>
          <p className="text-gray-500">View your full transaction history and monitor your spending.</p>
        </div>
      </section>

      {/* footer */}
      <footer className="text-center py-8 text-gray-400 text-sm">
        © 2026 BANKA — All rights reserved.
      </footer>
    </main>
  )
}
