
import { Link, NavLink } from "react-router-dom"

function Navbar() {
    return (
        <nav className="flex items-center justify-between bg-zinc-900 px-4 py-4 sm:px-6">

            {/* Brand */}
            <div>
                <Link
                    to="/"
                    className="text-xl font-bold text-white transition-colors hover:text-red-500 sm:text-2xl"
                >
                    Movie App
                </Link>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-4 sm:gap-8">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `text-sm font-medium transition-colors sm:text-base ${
                            isActive
                                ? "text-red-500"
                                : "text-gray-300 hover:text-white"
                        }`
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/favorites"
                    className={({ isActive }) =>
                        `text-sm font-medium transition-colors sm:text-base ${
                            isActive
                                ? "text-red-500"
                                : "text-gray-300 hover:text-white"
                        }`
                    }
                >
                    Favorites
                </NavLink>
            </div>

        </nav>
    )
}

export default Navbar
