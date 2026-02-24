import { Link } from "react-router-dom"
import { useState, useEffect } from "react";


function Navbar() {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("theme") === "dark";
    });

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    return (
        <nav className="bg-gray-100 dark:bg-zinc-800 px-6 py-4 flex justify-between items-center shadow-md">

            {/* Logo */}
            <h1 className="text-black dark:text-white text-xl font-bold tracking-wide">
                CodeSprint
            </h1>

            <button
                onClick={() => setDarkMode(!darkMode)}
                className=" top-2.5 right-60 bg-zinc-200 dark:bg-zinc-800 text-black dark:text-white px-4 py-2 rounded-lg shadow"
            >
                {darkMode ? "☀ Light" : "🌙 Dark"}

            </button>


            {/* Links */}
            <div className="space-x-6 text-black dark:text-white">
                <Link to="/" className="hover:text-blue-500 transition">
                    Dashboard
                </Link>

                <Link to="/analytics" className="hover:text-blue-500 transition">
                    Analytics
                </Link>
            </div>
        </nav>
    )
}

export default Navbar;