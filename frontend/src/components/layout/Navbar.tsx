'use client'

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    getUser();

    // Listen for auth changes (login/logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Logo area */}
      <Link href="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
          AI
        </div>
        <span className="font-bold text-xl tracking-tight text-gray-900">
          Job Assistant
        </span>
      </Link>

      {/* Navigation links (only show if logged in) */}
      {user && (
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
          <Link href="/dashboard" className={`hover:text-blue-600 transition ${pathname === '/dashboard' ? 'text-blue-600' : ''}`}>Dashboard</Link>
          <Link href="/resumes" className="hover:text-blue-600 transition">Resumes</Link>
          <Link href="/jobs" className="hover:text-blue-600 transition">Jobs</Link>
          <Link href="/applications" className="hover:text-blue-600 transition">Applications</Link>
        </div>
      )}

      {/* Auth buttons */}
      <div className="flex gap-4 items-center">
        {!loading && (
          <>
            {user ? (
              <>
                <span className="text-sm text-gray-500 hidden sm:block">{user.email}</span>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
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
              </>
            )}
          </>
        )}
      </div>
    </nav>
  );
}