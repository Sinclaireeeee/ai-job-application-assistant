import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Logo area */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
          AI
        </div>
        <span className="font-bold text-xl tracking-tight text-gray-900">
          Job Assistant
        </span>
      </div>

      {/* Navigation links (hidden on mobile) */}
      <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
        <Link href="/" className="hover:text-blue-600 transition">Dashboard</Link>
        <Link href="/" className="hover:text-blue-600 transition">Resumes</Link>
        <Link href="/" className="hover:text-blue-600 transition">Jobs</Link>
        <Link href="/" className="hover:text-blue-600 transition">Applications</Link>
      </div>

      {/* Auth buttons */}
      <div className="flex gap-4">
        <Link 
          href="/login" 
          className="text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center"
        >
          Log in
        </Link>
        <Link 
          href="/login" 
          className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Sign up
        </Link>
      </div>
    </nav>
  );
}