"use client";
import { handleLogout, getSession } from "@/login";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navigation() {
  const router = useRouter();
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSession() {
      const userSession = await getSession();
      setSession(userSession);
      setIsLoading(false);
    }
    loadSession();
  }, []);

  if (isLoading) {
    return (
      <nav className="text-lg mb-8 py-4 bg-white border-b border-gray-200 shadow">
        <div className="container mx-auto flex justify-between items-center">
          <div>Loading...</div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="text-lg py-4 bg-white border-b border-gray-200 shadow">
      <div className="container mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo and Navigation Links */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 lg:gap-10">
          <Link href="/" className="text-2xl font-bold">
            <h1 className="text-xl font-bold">Booking Software</h1>
          </Link>
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6">
            <Link href="/bookings" className="hover:bg-black hover:text-white rounded px-3 py-2 transition-colors">
              Bookings
            </Link>
            <Link href="/create-room" className="hover:bg-black hover:text-white rounded px-3 py-2 transition-colors">
              Create Room
            </Link>
            <Link href="/my-listings" className="hover:bg-black hover:text-white rounded px-3 py-2 transition-colors">
              My Listings
            </Link>
          </div>
        </div>
        
        {/* User Section */}
        <div className="flex flex-row gap-3 lg:gap-4">
          {session ? (
            // ✅ SHOW WHEN LOGGED IN
            <div className="flex items-center gap-4">
              <span>Welcome, <strong>{session.username}</strong></span>
              <form action={handleLogout}>
                <Button type="submit" variant="secondary">
                  Logout
                </Button>
              </form>
            </div>
          ) : (
            // ✅ SHOW WHEN NOT LOGGED IN
            <>
              <Button 
                className="text-sm lg:text-base" 
                onClick={() => router.push('/login')}
              >
                Login
              </Button>
              <Button 
                className="text-sm lg:text-base" 
                variant="secondary" 
                onClick={() => router.push('/signup')}
              >
                Sign up
              </Button>
              
            </>
          )}
        </div>
      </div>    
    </nav>
  );
}