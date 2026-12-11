import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ListIcon, XIcon, CaretDownIcon } from "@phosphor-icons/react";
import Logo from "/Images/sniptools-logo.png";
import "@fontsource-variable/inter";

// Shared textured button style (grain + gradient + glow + press effect)
const textured =
  "items-center justify-center gap-2 text-white border border-white/15 " +
  "[background-image:url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27120%27%20height=%27120%27%3E%3Cfilter%20id=%27n%27%3E%3CfeTurbulence%20type=%27fractalNoise%27%20baseFrequency=%27.85%27%20numOctaves=%273%27/%3E%3C/filter%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20filter=%27url(%23n)%27%20opacity=%27.22%27/%3E%3C/svg%3E'),linear-gradient(180deg,#b0907c_0%,#9f7e69_50%,#7d5f4d_100%)] " +
  "[background-blend-mode:overlay,normal] " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_16px_rgba(159,126,105,0.45)] " +
  "transition-[transform,box-shadow,filter] duration-75 hover:brightness-110 " +
  "active:translate-y-px active:shadow-[inset_0_2px_8px_rgba(0,0,0,0.4),0_0_8px_rgba(159,126,105,0.3)] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F7E69]";

const NavLinks = [
  { id: 1, label: "Home", link: "/" },
  { id: 2, label: "Tools", link: "#", dropdown: true },
  { id: 3, label: "About", link: "/about" },
];

const ToolLinks = [
  { id: 1, label: "Image Compressor", link: "/tools/image-compressor" },
  { id: 2, label: "Color Picker", link: "/tools/color-picker" },
  { id: 3, label: "Gradient Generator", link: "/tools/gradient-generator" },
];

export default function Header() {
  const [open, setOpen] = useState(false);           // mobile menu
  const [toolsOpen, setToolsOpen] = useState(false); // desktop tools dropdown
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false); // mobile tools
  const dropdownRef = useRef(null);

  // close desktop dropdown on outside click
  useEffect(() => {
    function onClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setToolsOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header className="relative flex items-center justify-between bg-white p-2 px-4 shadow-sm md:px-6">
      {/* Logo */}
      <div>
        <Link to="/">
          <img
            src={Logo}
            alt="SnipTools Logo"
            className="w-full max-w-[100px] sm:max-w-[130px]"
          />
        </Link>
      </div>

      {/* Desktop nav */}
      <nav className="font-inter hidden gap-7 text-base md:flex">
        {NavLinks.map((nav) =>
          nav.dropdown ? (
            <div
              key={nav.id}
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setToolsOpen(true)}
              onMouseLeave={() => setToolsOpen(false)}
            >
              <button
                onClick={() => setToolsOpen((prev) => !prev)}
                aria-haspopup="true"
                aria-expanded={toolsOpen}
                className="flex items-center gap-1 hover:text-[#9F7E69]"
              >
                {nav.label}
                <CaretDownIcon
                  size={14}
                  className={`transition-transform duration-200 ${
                    toolsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {toolsOpen && (
                <ul className="absolute left-0 top-full z-50 min-w-[200px] rounded-md border border-neutral-100 bg-white py-2 shadow-lg">
                  {ToolLinks.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={tool.link}
                        onClick={() => setToolsOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-neutral-50 hover:text-[#9F7E69]"
                      >
                        {tool.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <Link key={nav.id} to={nav.link} className="hover:text-[#9F7E69]">
              {nav.label}
            </Link>
          )
        )}
      </nav>

      {/* Desktop CTA */}
      <Link
        to="/tools"
        className={`${textured} font-inter hidden rounded-sm px-6 py-2 md:inline-flex`}
      >
        Explore Tools
      </Link>

      {/* Mobile toggle */}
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
          {NavLinks.map((nav) =>
            nav.dropdown ? (
              <div key={nav.id}>
                <button
                  onClick={() => setMobileToolsOpen((prev) => !prev)}
                  aria-expanded={mobileToolsOpen}
                  className="flex w-full items-center justify-between rounded-sm px-2 py-3 text-base hover:bg-neutral-50"
                >
                  {nav.label}
                  <CaretDownIcon
                    size={16}
                    className={`transition-transform duration-200 ${
                      mobileToolsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileToolsOpen && (
                  <ul className="flex flex-col pl-4">
                    {ToolLinks.map((tool) => (
                      <li key={tool.id}>
                        <Link
                          to={tool.link}
                          onClick={() => {
                            setOpen(false);
                            setMobileToolsOpen(false);
                          }}
                          className="block rounded-sm px-2 py-2 text-sm text-neutral-600 hover:bg-neutral-50"
                        >
                          {tool.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <Link
                key={nav.id}
                to={nav.link}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 text-base hover:bg-neutral-50"
              >
                {nav.label}
              </Link>
            )
          )}

          {/* Mobile CTA */}
          <Link
            to="/tools"
            onClick={() => setOpen(false)}
            className={`${textured} mt-2 flex w-full rounded-sm px-6 py-3`}
          >
            Explore Tools
          </Link>
        </nav>
      )}
    </header>
  );
}