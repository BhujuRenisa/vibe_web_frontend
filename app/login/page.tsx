
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "./login.dto";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
  });

  const onSubmit = (data: LoginDto) => {
    alert("Ready to send to backend");
    console.log(data);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-[#F6F1F0] p-8 rounded-xl">
        <h1 className="text-3xl font-bold text-center text-[#D9534F] mb-3">
          vibe.
        </h1>

        <h2 className="text-xl font-semibold text-center mb-6">
          Login to your account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block mb-1">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className="w-full p-3 border rounded-lg bg-white"
            />
            {errors.email && (
              <p className="text-red-600 text-sm">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              className="w-full p-3 border rounded-lg bg-white"
            />
            {errors.password && (
              <p className="text-red-600 text-sm">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#E8A898] text-white p-3 rounded-lg"
          >
            Login
          </button>
        </form>

        <p className="text-right text-sm mt-3">
          <Link
            href="/forget-password"
            className="text-[#D9534F] font-semibold"
          >
            Forgot Password?
          </Link>
        </p>

        <p className="text-center text-sm mt-5">
          Don't have an account?{" "}
          <Link href="/register" className="text-[#D9534F] font-semibold">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}
