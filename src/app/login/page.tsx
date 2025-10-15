"use client";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";

type FormValues = {
  mail: string;
  password: string;
};

export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Login failed:", errorText);
        alert("Login failed: " + res.status);
        return;
      }

      const response = await res.json();
      console.log("Response:", response);
      alert(JSON.stringify(response, null, 2));
    } catch (err) {
      console.error(err);
      alert("An error occurred while submitting the form.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-text">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Sign In</h2>

        
        <label
          className="text-sm font-medium block mb-1"
          htmlFor="mail"
        >
          Mail address
        </label>
        <input
          id="mail"
          type="email"
          className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          {...register("mail", {
            required: "Mail is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
        />
        {errors.mail && (
          <span className="text-red-500 text-sm">{errors.mail.message}</span>
        )}

        
        <label
          className="text-sm font-medium block mt-6 mb-1"
          htmlFor="password"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Must be at least 8 characters",
            },
          })}
        />
        {errors.password && (
          <span className="text-red-500 text-sm">{errors.password.message}</span>
        )}
        <label>don't have an account ?</label><Link  href="/login/register"> <span> register</span></Link>
        
        <button
          className="w-full mt-8 bg-green-700 text-white font-semibold py-3 rounded-lg transition-transform transform hover:scale-105"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
