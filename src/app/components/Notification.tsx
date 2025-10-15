"use client";

import { faBell } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dialog, DialogPanel, DialogTitle, Description } from "@headlessui/react";
import { useState, useEffect } from "react";

export default function Notification() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDarkMode = () => {
      const hasDarkClass = document.documentElement.classList.contains("dark");
      setIsDark(hasDarkClass);
    };

    checkDarkMode();

    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="transition-colors duration-200 p-2 rounded-md"
        style={{ backgroundColor: isDark ? "#374151" : "#f3f4f6" }}
      >
        <FontAwesomeIcon
          icon={faBell}
          className="text-lg cursor-pointer transition-colors duration-200"
          style={{
            color: isDark ? "#e5e7eb" : "#1f2937",
          }}
        />
      </button>

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

        <div className="fixed flex justify-end items-baseline top-14 inset-0 p-4">
          <DialogPanel
            className="max-w-md w-full space-y-4 border p-6 rounded-lg shadow-xl"
            style={{
              backgroundColor: isDark ? "#111827" : "#ffffff",
              borderColor: isDark ? "#374151" : "#e5e7eb",
              color: isDark ? "#f9fafb" : "#111827",
            }}
          >
            <DialogTitle className="font-bold text-lg">
              Account expiring soon
            </DialogTitle>
            <Description
              className="text-sm"
              style={{
                color: isDark ? "#d1d5db" : "#6b7280",
              }}
            >
              Your account will be permanently deleted if no action is taken.
              Contact Tech-team to renew your account.
            </Description>

            <div className="flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
