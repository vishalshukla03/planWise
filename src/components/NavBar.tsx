"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";
import { BASE_URL } from "@/utils/constants";
import { useState, useEffect } from "react";

interface User {
  firstName: string;
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (
      pathname === "/login" ||
      pathname === "/signup"
    ) {
      return;
    }

    axios
      .get(`${BASE_URL}/api/auth/profile`, {
        withCredentials: true,
      })
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        setUser(null);
      });
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await axios.post(
        `${BASE_URL}/api/auth/logout`,
        {},
        {
          withCredentials: true,
        }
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

  return (
    <>
      {user && (
        <div className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between z-50">
          <Link
            href="/"
            className="text-lg md:text-xl font-bold text-black"
          >
            PlanWise AI
          </Link>

          <div className="relative group">
            <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold text-sm md:text-base">
              {user?.firstName
                ? user.firstName.charAt(0).toUpperCase() : "U"}
            </button>
            <div
              className="
                absolute right-0 mt-2 w-40 md:w-44
                bg-white border rounded-xl shadow-lg
                opacity-0 invisible
                group-hover:opacity-100
                group-hover:visible
                transition-all duration-200
                z-50
              "
            >
              <div className="px-4 py-3 border-b">
                <p className="font-medium text-gray-800 text-sm md:text-base">
                  Hi, {user?.firstName || "User"} 👋
                </p>
              </div>

              <Link
                href="/"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-100 text-sm md:text-base"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-b-xl text-sm md:text-base"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}