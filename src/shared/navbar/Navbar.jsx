
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";

// Navigation Links
const navLinks = [
    {
        to: "/",
        label: "Home",
        end: true,
    },
    {
        to: "/book",
        label: "Listed Books",
    },
    {
        to: "/pages-to-read",
        label: "Pages to Read",
    },
];

// Reusable Active Link Styling
const getNavLinkClass = ({ isActive }) =>
    `block rounded-lg border px-4 py-2 text-sm font-semibold ${
        isActive
            ? "!border-green-700 !bg-green-600 !text-white"
            : "!border-transparent !text-base-content hover:!bg-base-200 text-white"
    }`;

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Close mobile menu when pressing Escape
    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Close mobile menu
    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="mt-4 sticky top-0 z-50 w-full bg-base-100">

            <div className="navbar relative mx-auto min-h-16 max-w-7xl px-4  sm:px-6 lg:px-8">

                {/* Navbar Start: Mobile Button & Logo */}
                <div className="navbar-start flex-1">

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(true)}
                        aria-label="Open navigation menu"
                        aria-expanded={isMenuOpen}
                        className="btn btn-ghost btn-square mr-2 lg:hidden"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>

                    {/* Brand Logo */}
                    <Link
                        to="/"
                        className="text-xl font-extrabold sm:text-2xl"
                    >
                        Book <span className="text-green-800">Vibe</span>
                    </Link>
                </div>


                {/* Navbar Center: Desktop Navigation */}
                <nav
                    aria-label="Main navigation"
                    className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
                >
                    <ul className="menu menu-horizontal flex-nowrap gap-2 p-0">

                        {navLinks.map((link) => (
                            <li key={link.to}>
                                <NavLink
                                    to={link.to}
                                    end={link.end}
                                    className={getNavLinkClass}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}

                    </ul>
                </nav>


                {/* Navbar End: Desktop Authentication */}
                <div className="navbar-end hidden flex-none items-center gap-3 lg:flex">

                    <Link
                        to=""
                        className="btn btn-outline hover:text-white btn-success text-green-800"
                    >
                        Sign In
                    </Link>

                    <Link
                        to=""
                        className="btn btn-success text-white"
                    >
                        Sign Up
                    </Link>

                </div>

            </div>


            {/* Mobile Drawer Menu */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[100] lg:hidden">

                    {/* Background Overlay */}
                    <button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Close navigation menu"
                        className="absolute inset-0 h-full w-full bg-black/50"
                    />


                    {/* Right Side Drawer */}
                    <aside
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile navigation"
                        className="absolute left-0 top-0 flex h-dvh w-1/2 flex-col bg-base-100 p-3 shadow-2xl sm:p-5"
                    >

                        {/* Drawer Header */}
                        <div className="flex items-center justify-between gap-1 border-b border-base-300 pb-4">

                            <Link
                                to="/"
                                onClick={closeMenu}
                                className="text-base font-extrabold sm:text-lg"
                            >
                                Book <span className="text-green-600">Vibe</span>
                            </Link>

                            <button
                                type="button"
                                onClick={closeMenu}
                                aria-label="Close menu"
                                className="btn btn-ghost btn-sm btn-square"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>

                        </div>


                        {/* Mobile Navigation Links */}
                        <nav className="mt-5">

                            <ul className="menu w-full gap-2 p-0">

                                {navLinks.map((link) => (
                                    <li key={link.to}>
                                        <NavLink
                                            to={link.to}
                                            end={link.end}
                                            onClick={closeMenu}
                                            className={getNavLinkClass}
                                        >
                                            {link.label}
                                        </NavLink>
                                    </li>
                                ))}

                            </ul>

                        </nav>


                        {/* Authentication Buttons At Bottom */}
                        <div className="mt-auto grid gap-2 border-t border-base-300 pt-4">

                            <Link
                                to="/sign-in"
                                onClick={closeMenu}
                                className="btn btn-outline text-green-800 btn-success btn-sm w-full"
                            >
                                Sign In
                            </Link>

                            <Link
                                to="/sign-up"
                                onClick={closeMenu}
                                className="btn btn-success btn-sm w-full text-green-700"
                            >
                                Sign Up
                            </Link>

                        </div>

                    </aside>

                </div>
            )}

        </header>
    );
};

export default Navbar;
