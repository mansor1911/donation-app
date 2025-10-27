import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaHeart } from "react-icons/fa"; 

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const links = ["Home", "Causes", "Single Cause", "About Us", "Contact Us"];

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-black">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-sm text-gray-300">
        <a href="/" className="flex items-center gap-2">
          <FaHeart className="text-orange-400 text-lg" />
          <span className="font-bold text-white text-lg tracking-wide">HeartFund</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((label) => (
            <li key={label}>
              <a
                href={`#${label.toLowerCase().replace(" ", "-")}`}
                onClick={() => setActive(label)}
                className={`transition-colors ${
                  active === label
                    ? "text-white font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#donate"
          className="hidden rounded-full bg-[#F97316] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#fb923c] active:scale-[.97] lg:inline-block"
        >
          DONATE
        </a>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="text-gray-300 lg:hidden"
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="bg-black/95 px-6 pb-4 text-gray-300 lg:hidden">
          <ul className="flex flex-col gap-3">
            {links.map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase().replace(" ", "-")}`}
                  onClick={() => {
                    setActive(label);
                    setOpen(false);
                  }}
                  className={`block rounded-md px-2 py-1.5 ${
                    active === label
                      ? "text-white font-semibold"
                      : "hover:text-white"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#donate"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-full bg-[#F97316] px-6 py-2.5 text-center font-semibold text-white hover:bg-[#fb923c]"
              >
                DONATE
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
