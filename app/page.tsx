import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <main className="flex-1 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Hello World! 🌍
        </h1>
        <Link
          href="/users"
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl text-lg font-medium shadow-lg transition"
        >
          Go to Users
        </Link>
      </main>

      <footer className="text-center py-4 border-t border-gray-700 text-gray-400 text-sm">
        © {new Date().getFullYear()} My Next.js App
      </footer>
    </div>
  );
}
