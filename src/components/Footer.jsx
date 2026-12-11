import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "@phosphor-icons/react";

const toolLinks = [
  { label: "Image Compressor", to: "/tools/image-compressor" },
  { label: "Color Picker", to: "/tools/color-picker" },
  { label: "Gradient Generator", to: "/tools/gradient-generator" },
];
export default function Footer() {
  return (
    <footer className="font-inter border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <Link to="/" aria-label="SnipTools home">
              <img
                src="/Images/sniptools-logo.png"
                alt="SnipTools"
                className="w-full max-w-[130px]"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-600">
              Fast, private, browser-based tools for everyday creative work.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 sm:gap-16">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                Explore
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link className="hover:text-[#9F7E69]" to="/">
                    Home
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-[#9F7E69]" to="/about">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                Tools
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {toolLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      className="group inline-flex items-center gap-1 hover:text-[#9F7E69]"
                      to={to}
                    >
                      {label}
                      <ArrowUpRightIcon
                        size={14}
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; MMXXVI SnipTools. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
