"use client";
import { Switch } from "@headlessui/react";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";

export default function DarkLightMode() {
  const [enabled, setEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const storedTheme = localStorage.getItem("theme");
    let isDark = false;

    if (storedTheme === "dark") {
      isDark = true;
    } else if (storedTheme === "light") {
      isDark = false;
    } else {
      isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    setEnabled(isDark);
    document.documentElement.className = isDark ? 'dark' : '';
  }, [mounted]);

  const toggleTheme = (value: boolean) => {
    setEnabled(value);
    document.documentElement.className = value ? 'dark' : '';
    localStorage.setItem("theme", value ? "dark" : "light");
  };

  if (!mounted) {
    return (
      <div className="w-20 h-10 rounded-full bg-gray-200 animate-pulse"></div>
    );
  }

  return (
    <Switch
      checked={enabled}
      onChange={toggleTheme}
      className="group relative flex items-center w-20 h-10 rounded-full border px-3 py-1 cursor-pointer transition-colors duration-300 data-[checked]:bg-gray-800 data-[checked]:border-gray-600 bg-yellow-400 border-yellow-500"
    >
      <FontAwesomeIcon
        icon={faSun}
        className={`text-yellow-500 transition-opacity duration-300 ${enabled ? "opacity-0" : "opacity-100"}`}
      />
      <FontAwesomeIcon
        icon={faMoon}
        className={`text-gray-600 ml-auto transition-opacity duration-300 ${enabled ? "opacity-100 text-white" : "opacity-0"}`}
      />
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 w-8 h-8 rounded-full bg-white/60 shadow-md transition-transform duration-300 ${
          enabled ? "translate-x-10 opacity-60 border" : "translate-x-0 opacity-60"
        }`}
      />
    </Switch>
  );
}