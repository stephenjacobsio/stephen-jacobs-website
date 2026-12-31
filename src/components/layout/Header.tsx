"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Folder, Mail } from "lucide-react";

const Header: React.FC = () => {
  const pathname = usePathname();
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme from localStorage or default to light mode
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    }
  }, []);

  // Toggle theme and update localStorage
  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setIsDarkMode(!isDarkMode);
  };

  const menuItems = [
    { href: "/about", label: "About", icon: Folder },
    { href: "/projects", label: "Projects", icon: Folder },
    { href: "/contact", label: "Contact", icon: Mail },
  ];

  return (
    <header className="w-full bg-gray-900 text-gray-100 border-b border-gray-800 shadow-md sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-5 flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:gap-4 sm:items-center sm:justify-between">
        <Link href="/" className="font-mono text-base sm:text-lg flex items-center space-x-2 group transition-all duration-300">
          <span className="text-cyan-400">~</span>
          <span className="text-blue-500">&gt;</span>
          <span className="text-green-500 group-hover:text-green-400">Stephen</span>
          <span className="text-gray-100">Jacobs</span>
        </Link>

        <div className="flex w-full items-center justify-between gap-1 sm:w-auto sm:justify-start sm:gap-8">
          {menuItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`font-mono text-sm sm:text-base inline-flex min-h-11 items-center gap-1.5 px-1 sm:px-0 transition-colors duration-300 ${
                pathname.replace(/\/$/, "") === href
                  ? "text-cyan-400"
                  : "text-gray-400 hover:text-cyan-400"
              }`}
              aria-current={pathname.replace(/\/$/, "") === href ? "page" : undefined}
            >
              <Icon size={18} className="hidden sm:block shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="min-h-11 min-w-11 flex items-center justify-center p-2 rounded-md transition-all duration-300 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-50"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? (
              <Sun size={20} className="text-yellow-400" />
            ) : (
              <Moon size={20} className="text-gray-100" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;