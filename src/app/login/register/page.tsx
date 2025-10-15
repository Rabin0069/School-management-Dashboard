"use client";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type FormValues = {
  Username: string;
  Email: string;
  Password: string;
  CompanyName: string;
  Address: string;
  CompanyShortName: string;
  ContactNumber: string;
  ContactPerson: string;
  PAN: string;
};

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-text">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md space-y-4"
      >
        <h2 className="text-3xl font-bold text-center mb-4">Register</h2>

        {/* Username */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="Username">
            Username
          </label>
          <input
            id="Username"
            type="text"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("Username", { required: "Username is required" })}
          />
          {errors.Username && (
            <span className="text-red-500 text-sm">{errors.Username.message}</span>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="Email">
            Email
          </label>
          <input
            id="Email"
            type="email"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("Email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
          />
          {errors.Email && (
            <span className="text-red-500 text-sm">{errors.Email.message}</span>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="Password">
            Password
          </label>
          <input
            id="Password"
            type="password"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("Password", {
              required: "Password is required",
              minLength: { value: 8, message: "At least 8 characters" },
            })}
          />
          {errors.Password && (
            <span className="text-red-500 text-sm">{errors.Password.message}</span>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="CompanyName">
            Company Name
          </label>
          <input
            id="CompanyName"
            type="text"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("CompanyName", { required: "Company Name is required" })}
          />
          {errors.CompanyName && (
            <span className="text-red-500 text-sm">{errors.CompanyName.message}</span>
          )}
        </div>

        {/* Company Short Name */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="CompanyShortName">
            Company Short Name
          </label>
          <input
            id="CompanyShortName"
            type="text"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("CompanyShortName", { required: "Short Name is required" })}
          />
          {errors.CompanyShortName && (
            <span className="text-red-500 text-sm">{errors.CompanyShortName.message}</span>
          )}
        </div>

        {/* Address */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="Address">
            Address
          </label>
          <input
            id="Address"
            type="text"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("Address", { required: "Address is required" })}
          />
          {errors.Address && (
            <span className="text-red-500 text-sm">{errors.Address.message}</span>
          )}
        </div>

        {/* Contact Number */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="ContactNumber">
            Contact Number
          </label>
          <input
            id="ContactNumber"
            type="tel"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("ContactNumber", {
              required: "Contact Number is required",
              pattern: { value: /^[0-9]+$/, message: "Only numbers allowed" },
            })}
          />
          {errors.ContactNumber && (
            <span className="text-red-500 text-sm">{errors.ContactNumber.message}</span>
          )}
        </div>

        {/* Contact Person */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="ContactPerson">
            Contact Person
          </label>
          <input
            id="ContactPerson"
            type="text"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("ContactPerson", { required: "Contact Person is required" })}
          />
          {errors.ContactPerson && (
            <span className="text-red-500 text-sm">{errors.ContactPerson.message}</span>
          )}
        </div>

        {/* PAN */}
        <div>
          <label className="text-sm font-medium block mb-1" htmlFor="PAN">
            PAN
          </label>
          <input
            id="PAN"
            type="text"
            className="bg-gray-100/60 w-full text-gray-800 mt-1 border py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            {...register("PAN", { required: "PAN is required" })}
          />
          {errors.PAN && (
            <span className="text-red-500 text-sm">{errors.PAN.message}</span>
          )}
        </div>

        {/* Submit */}
        <button
          className="w-full mt-6 bg-green-700 text-white font-semibold py-3 rounded-lg transition-transform transform hover:scale-105"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
