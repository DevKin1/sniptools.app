import {
  ImagesIcon,
  EyedropperSampleIcon,
  PaletteIcon,
} from "@phosphor-icons/react";
import { motion } from "motion/react";

// Shared textured button style (grain + gradient + glow + press effect)
const textured =
  "inline-flex items-center justify-center gap-2 text-white border border-white/15 " +
  "[background-image:url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27120%27%20height=%27120%27%3E%3Cfilter%20id=%27n%27%3E%3CfeTurbulence%20type=%27fractalNoise%27%20baseFrequency=%27.85%27%20numOctaves=%273%27/%3E%3C/filter%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20filter=%27url(%23n)%27%20opacity=%27.22%27/%3E%3C/svg%3E'),linear-gradient(180deg,#b0907c_0%,#9f7e69_50%,#7d5f4d_100%)] " +
  "[background-blend-mode:overlay,normal] " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_16px_rgba(159,126,105,0.45)] " +
  "transition-[transform,box-shadow,filter] duration-75 hover:brightness-110 " +
  "active:translate-y-px active:shadow-[inset_0_2px_8px_rgba(0,0,0,0.4),0_0_8px_rgba(159,126,105,0.3)] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F7E69]";

const tools = [
  {
    id: 1,
    title: "Image Compressor",
    description:
      "Set the exact file size you need and get the sharpest image that fits under it. Drop in one image or a whole batch.",
    features: [
      "Choose a target size in KB or MB",
      "Batch compress multiple images at once",
      "Download as lightweight WebP files",
    ],
    badge: "Most popular",
    cta: "Compress images",
    href: "/tools/image-compressor",
    icon: ImagesIcon,
  },
  {
    id: 2,
    title: "Color Picker",
    description:
      "Pick any color and instantly get its value in every format you need, ready to copy with one click.",
    features: [
      "HEX, RGB, HSL, and more",
      "Pick from the color wheel or an uploaded image",
      "Save colors to build a palette",
    ],
    cta: "Pick a color",
    href: "/tools/color-picker",
    icon: EyedropperSampleIcon,
  },
  {
    id: 3,
    title: "Style Generator",
    description:
      "Mix gradients, grainy textures, and effects like glow and shadows visually, then copy clean code that's ready to ship.",
    features: [
      "Linear, radial, and conic gradients",
      "Grain textures, glow, shadows, and press effects",
      "One-click CSS and Tailwind export",
    ],
    cta: "Create a style",
    href: "/tools/style-generator",
    icon: PaletteIcon,
  },
];

export default function ToolsShowcase() {
  return (
    <section className="font-inter mx-auto overflow-x-clip px-4 py-16 sm:px-6 md:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 sm:text-sm">
          The Toolkit
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
          Everything you need to polish your visuals
        </h2>
        <p className="mt-4 text-sm text-neutral-600 sm:text-base">
          Three focused tools, zero clutter. Pick one and get a result in
          seconds.
        </p>
      </div>

      <div className="mt-10 grid w-full grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
        {tools.map(({ id, title, description, features, badge, cta, href, icon: Icon }) => (
          <motion.article
            key={id}
            className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md sm:p-6 md:last:col-span-2 lg:last:col-span-1"
            initial={{ rotateY: -10, rotateX: 10 }}
            whileHover={{ rotateY: 0, rotateZ: 0 }}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100">
                <Icon size={24} />
              </span>
              {badge && (
                <span className={`${textured} rounded-full px-3 py-1 text-xs font-medium`}>
                  {badge}
                </span>
              )}
            </div>

            <h3 className="mt-5 text-lg font-medium sm:text-xl">{title}</h3>
            <p className="mt-2 text-sm text-neutral-600">{description}</p>

            <ul className="mt-5 space-y-2 text-sm text-neutral-700">
              {features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span aria-hidden="true">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* mt-auto pins the CTA to the bottom so cards line up */}
            <div className="mt-auto pt-6">
              <a
                href={href}
                className={`${textured} w-full whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm`}
              >
                {cta}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 text-center md:mt-12">
        <a
          href="/tools"
          className={`${textured} w-full rounded-full px-5 py-2.5 text-xs font-medium sm:w-auto sm:px-6 sm:py-3 sm:text-sm`}
        >
          Explore all tools
        </a>
        <p className="mt-3 text-xs text-neutral-500">
          Free to use. No sign-up required.
        </p>
      </div>
    </section>
  );
}