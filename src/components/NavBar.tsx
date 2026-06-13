"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";
import { BASE_URL } from "@/utils/constants";
import { useEffect, useState } from "react";
import { LayoutDashboard, CheckSquare, LogOut, UserCircle2 } from "lucide-react";

interface User {
  firstName: string;
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (
      pathname === "/login" ||
      pathname === "/signup"
    ) {
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}/api/auth/profile`,
          {
            withCredentials: true,
          }
        );

        setUser(res.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await axios.post(
        `${BASE_URL}/api/auth/logout`,
        {},
        { withCredentials: true, }
      );

      setUser(null);
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  if (
    pathname === "/login" ||
    pathname === "/signup"
  ) {
    return null;
  }

  if (loading) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto  px-4 py-2">
        <div className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/80 backdrop-blur-xl shadow-lg px-4 md:px-6 py-1">

          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white flex items-center justify-center font-bold">
              P
            </div>

            <div>
              <h1 className="font-bold text-gray-900 text-lg">
                PlanWise AI
              </h1>
              <p className="text-xs text-gray-500">
                Productivity Assistant
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <Link
              href="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${pathname === "/"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link
              href="/tasks"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${pathname === "/tasks"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <CheckSquare size={18} />
              Tasks
            </Link>
          </nav>

          {user && (
            <div className="relative group">
              <button className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2 hover:bg-gray-50 transition">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white flex items-center justify-center font-semibold">
                  {user.firstName.charAt(0).toUpperCase()}
                </div>

                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-800">
                    {user.firstName}
                  </p>
                </div>
              </button>

              <div
                className="
                  absolute right-0 mt-3 w-56
                  rounded-2xl border border-gray-100
                  bg-white shadow-xl
                  opacity-0 invisible
                  group-hover:opacity-100
                  group-hover:visible
                  transition-all duration-200
                  overflow-hidden
                "
              >
                <div className="p-4 border-b">
                  <div className="flex items-center gap-3">
                    <UserCircle2 size={32} />
                    <div>
                      <p className="font-medium">
                        {user.firstName}
                      </p>
                      <p className="text-xs text-gray-500">
                        Welcome back 👋
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  href="/"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <Link
                  href="/tasks"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
                >
                  <CheckSquare size={18} />
                  All Tasks
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}