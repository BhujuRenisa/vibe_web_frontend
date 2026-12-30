"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "./forget_password.dto";

export default function ForgetPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({
    resolver: classValidatorResolver(ForgetPasswordDto),
  });

  const onSubmit = (data: ForgetPasswordDto) => {
    alert("Ready to send to backend");
    console.log(data);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-[#F6F1F0] p-8 rounded-xl">
        <h1 className="text-3xl font-bold text-center text-[#D9534F] mb-3">
          vibe.
        </h1>

        <h2 className="text-xl font-semibold text-center mb-3">
          Forgot Password?
        </h2>

        <p className="text-center text-sm mb-6">
          Enter your email address to reset your password.
        </p>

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

          <button
            type="submit"
            className="w-full bg-[#E8A898] text-white p-3 rounded-lg"
          >
            Reset Password
          </button>
        </form>

        <p className="text-center text-sm mt-5">
          Remember your password?{" "}
          <Link href="/login" className="text-[#D9534F] font-semibold">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
