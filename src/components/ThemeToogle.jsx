import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 px-5 h-8 rounded-full 
                 bg-[var(--bg-secondary)] 
                 border border-[var(--border-color)]
                 hover:bg-[var(--hover-bg)]
                 transition duration-300 relative z-3"
    >
      {darkMode ? (
        <>
          <FiSun className="text-gray-400 text-xs" />
          <span className="text-xs text-gray-500">SOMBRE</span>
        </>
      ) : (
        <>
          <FiMoon className="text-gray-500 text-xs" />
          <span className="text-xs text-gray-500">CLAIRE</span>
        </>
      )}
    </button>
  );
}

export default ThemeToggle;