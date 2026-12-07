import { useState } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import Logo from "/Images/sniptools-logo.png";
import "@fontsource-variable/inter";

const NavLinks = [
  { id: 1, label: "Home", link: "#" },
  { id: 2, label: "Tools", link: "#" },
  { id: 3, label: "About", link: "#" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-between bg-white p-2 px-4 shadow-sm md:px-6">
      <div>
        <img
          src={Logo}
          alt="SnipTools Logo"
          className="w-full max-w-[100px] sm:max-w-[130px]"
        />
      </div>

      {/* Desktop nav */}
      <nav className="font-inter hidden gap-7 text-base md:flex">
        {NavLinks.map((nav) => (
          <a key={nav.id} href={nav.link}>
            {nav.label}
          </a>
        ))}
      </nav>

      {/* Desktop CTA */}
      <button className="inset-shadow-h1 font-inter hidden rounded-sm bg-[#9F7E69] px-6 py-2 text-white md:block">
        Explore Tools
      </button>

      {/* Mobile menu toggle */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="rounded-sm p-2 md:hidden"
      >
        {open ? <XIcon size={24} /> : <ListIcon size={24} />}
      </button>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-menu"
          className="font-inter absolute left-0 top-full z-50 flex w-full flex-col gap-1 border-t border-neutral-100 bg-white p-4 shadow-md md:hidden"
        >
          {NavLinks.map((nav) => (
            <a
              key={nav.id}
              href={nav.link}
              onClick={() => setOpen(false)}
              className="rounded-sm px-2 py-3 text-base hover:bg-neutral-50"
            >
              {nav.label}
            </a>
          ))}
          <button
            onClick={() => setOpen(false)}
            className="inset-shadow-h1 mt-2 w-full rounded-sm bg-[#9F7E69] px-6 py-3 text-white"
          >
            Explore Tools
          </button>
        </nav>
      )}
    </header>
  );
}