"use client";

import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { BASE_URL } from "@/utils/constants";
import { Eye, EyeOff } from "lucide-react";


export default function LoginPage() {

  const router = useRouter();

  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();
    setError("");
    if (!emailId || !password) {

      setError("All fields are required");
      return;
    }

    try {

      const res = await axios.post(
        BASE_URL + "/api/auth/login",
        {
          emailId,
          password
        },
        {
          withCredentials: true
        }
      );
   
      router.push("/");

    } catch (error: any) {

      console.log(error);

      setError(
        error?.response?.data?.error ||
        "Login failed"
      );
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 md:p-8">

        <div className="text-center mb-6 md:mb-8">

          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Login to your account
          </p>

        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-4 md:space-y-5"
        >

          <div>

            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={emailId}
              onChange={(e) =>
                setEmailId(e.target.value)
              }
              required
              className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black text-sm md:text-base"
            />

          </div>

          <div>

            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
                className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black pr-12 text-sm md:text-base"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {
                  showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />
                }
              </button>
            </div>
          </div>

          {
            error && (
              <p className="text-red-500 text-xs md:text-sm">
                {error}
              </p>
            )
          }

          <button
            type="submit"
            className="w-full bg-black text-white py-2 md:py-3 rounded-xl font-semibold hover:opacity-90 transition text-sm md:text-base"
          >
            Login
          </button>
        </form>
        <p className="text-center text-xs md:text-sm text-gray-500 mt-6">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="text-black font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}