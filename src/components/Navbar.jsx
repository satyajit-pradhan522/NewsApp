import { Menu, Search } from "lucide-react";
import React, { useContext } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const links = [
    "Business",
    "Entertainment",
    "General",
    "Health",
    "Science",
    "Sports",
    "Technology",
  ];

  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div className="fixed w-full dark:bg-blue-900 bg-white z-10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo / */}
        <div className="md:text-2xl text-lg font-bold dark:text-gray-100 text-blue-600 cursor-pointer">
          NewsApp
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          {links.map((link) => {
            return (
              <p
                key={link}
                className="text-gray-700 dark:text-gray-200 dark:hover:text-white hover:text-blue-600 transition cursor-pointer"
              >
                {link}
              </p>
            );
          })}
        </div>
        {/* Search Input */}
        <div className="flex items-center justify-center gap-4">
          <div className="relative bg-gray-200 p-2 rounded-lg">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              placeholder="Search news..."
              className="md:pl-10 pl-7 w-30 md:w-64 outline-none focus:outline-none"
            />
          </div>
          <button
            onClick={toggleTheme}
            className="bg-gray-200 dark:bg-blue-500 dark:text-gray-200 px-3 py-2 rounded-lg cursor-pointer"
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>

          {/* Mobile menu button  */}
          <button className="md:hidden">
            <Menu size={25} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
