"use client";

import React from "react";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";

export default function AddEmployee() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    joinDate: "",
    assignedClass: "",
    employmentType: "full-time",
    subject: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Staff Data:", formData);
    // Add your submit logic here
    setIsOpen(false);
    // Reset form
    setFormData({
      name: "",
      joinDate: "",
      assignedClass: "",
      employmentType: "full-time",
      subject: ""
    });
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-background border hover:bg-hover text-text px-4 py-2 rounded-lg text-sm font-medium transition"
      >
        Add Staff <FontAwesomeIcon icon={faPlus} />
      </button>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        
        <div className="fixed inset-0 flex justify-center items-center p-4">
          <DialogPanel className="max-w-md w-full space-y-4 border border-border md:max-w-1/2 sd:max-w-1/4 bg-background p-6 rounded shadow-lg">
            <DialogTitle className="font-semibold text-lg text-gray-800">
              Enter the Staff Details
            </DialogTitle>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-border text-text rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter staff name"
                />
              </div>

              {/* Join Date Field */}
              <div>
                <label htmlFor="joinDate" className="block text-sm font-medium text-text mb-1">
                  Join Date
                </label>
                <input
                  type="date"
                  id="joinDate"
                  name="joinDate"
                  value={formData.joinDate}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-border text-text rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Assigned Class Field */}
              <div>
                <label htmlFor="assignedClass" className="block text-sm font-medium text-text mb-1">
                  Assigned Class
                </label>
                <input
                  type="text"
                  id="assignedClass"
                  name="assignedClass"
                  value={formData.assignedClass}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-border text-text rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Grade 10-A"
                />
              </div>

              {/* Employment Type Checkboxes */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Employment Type
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="employmentType"
                      value="full-time"
                      checked={formData.employmentType === "full-time"}
                      onChange={handleChange}
                      className="w-4 h-4 text-text focus:ring-blue-500"
                    />
                    <span className="text-sm text-text">Full Time</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="employmentType"
                      value="part-time"
                      checked={formData.employmentType === "part-time"}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-text">Part Time</span>
                  </label>
                </div>
              </div>

              {/* Subject Field */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-text mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-border text-text rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Mathematics"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}