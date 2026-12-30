
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "./register.dto";

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
  });

  const onSubmit = (data: RegisterDto) => {
    alert("Ready to send to backend");
    console.log(data);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-10 bg-[#EBDCDA]">
      <div className="w-full max-w-md bg-[#F6F1F0] rounded-3xl shadow-lg p-8 sm:p-10">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#D9534F] tracking-wide">
            vibe.
          </h1>

          <h2 className="text-2xl font-semibold text-[#2B2B2B] mt-5">
            Create your account
          </h2>

          <p className="text-[#8A8A8A] mt-2 text-sm">
            Meet people who share your interests.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2 text-[#2B2B2B]">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              {...register("name")}
              className="w-full rounded-xl border border-[#EBDCDA] bg-white px-4 py-3 outline-none focus:border-[#D9534F]"
            />

            {errors.name && (
              <p className="text-red-600 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-[#2B2B2B]">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className="w-full rounded-xl border border-[#EBDCDA] bg-white px-4 py-3 outline-none focus:border-[#D9534F]"
            />

            {errors.email && (
              <p className="text-red-600 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-[#2B2B2B]">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              {...register("password")}
              className="w-full rounded-xl border border-[#EBDCDA] bg-white px-4 py-3 outline-none focus:border-[#D9534F]"
            />

            {errors.password && (
              <p className="text-red-600 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#E8A898] hover:bg-[#D9534F] text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-sm text-[#8A8A8A] mt-7">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-[#D9534F] font-semibold hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </main>
  );
}
