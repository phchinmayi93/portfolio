import React from "react";
import { navLinks } from "../constants/index.js";

const NavItems = ({ className = "", onClick }) => (
    <ul className={className}>
        {navLinks.map(({ id, href, name }) => (
            <li key={id}>
                <a
                    href={href}
                    onClick={onClick} // for closing menu on mobile
                    className="block px-4 py-2 text-neutral-300 hover:text-white transition-colors font-medium"
                >
                    {name}
                </a>
            </li>
        ))}
    </ul>
);

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/90">
            <div className="max-w-7xl mx-auto">
                {/* Top Row */}
                <div className="flex justify-between items-center py-5 px-4">
                    {/* Logo */}
                    <a
                        href="/"
                        className="text-neutral-400 font-bold text-xl hover:text-white transition-colors"
                    >
                        CHINMAYI
                    </a>

                    {/* Mobile toggle */}
                    <button
                        onClick={toggleMenu}
                        className="text-neutral-400 hover:text-white focus:outline-none sm:hidden flex"
                        aria-label="Toggle menu"
                    >
                        <img
                            src={isOpen ? "assets/close.svg" : "assets/menu.svg"}
                            alt="toggle"
                            className="w-6 h-6"
                        />
                    </button>

                    {/* Desktop nav (flex starting from sm breakpoint) */}
                    <nav className="hidden sm:flex">
                        <NavItems className="flex gap-8 items-center " />
                    </nav>
                </div>

                {/* Mobile nav – opens below */}
                <div className={`nav-sidebar ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
                    <nav className="p-5">
                        <NavItems onClick={closeMenu} />
                    </nav>
                </div>

            </div>
        </header>
    );
};

export default Navbar;
