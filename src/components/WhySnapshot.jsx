import {
  LightningIcon,
  ShieldCheckIcon,
  LockOpenIcon,
  CopyIcon,
  SparkleIcon,
  DevicesIcon,
  CheckIcon,
  XIcon,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";

const reasons = [
  {
    id: 1,
    title: "Fast, always",
    description:
      "Results in seconds. No uploads to wait on, no queues, no loading screens between you and the result.",
    icon: LightningIcon,
    wide: true,
    visual: "speed",
  },
  {
    id: 2,
    title: "Private by design",
    description:
      "Your images are processed in your browser and never leave your device.",
    icon: ShieldCheckIcon,
  },
  {
    id: 3,
    title: "No account needed",
    description:
      "Open a tool and start. No sign-up, no email, no trial that expires.",
    icon: LockOpenIcon,
  },
  {
    id: 4,
    title: "Copy-ready output",
    description:
      "HEX, RGB, HSL, CSS, and Tailwind snippets, ready to paste into your project with one click.",
    icon: CopyIcon,
  },
  {
    id: 5,
    title: "Clean, focused tools",
    description:
      "Each tool does one thing well, with no clutter, popups, or ads fighting for attention.",
    icon: SparkleIcon,
  },
  {
    id: 6,
    title: "Works everywhere",
    description:
      "Responsive on phone, tablet, and desktop. Nothing to install, and nothing to update.",
    icon: DevicesIcon,
    wide: true,
    visual: "devices",
  },
];

const comparison = [
  { label: "Sign-up required", others: "Often", snapshot: "Never" },
  {
    label: "Files uploaded to a server",
    others: "Usually",
    snapshot: "No, stays on your device",
  },
  { label: "Ads and popups", others: "Everywhere", snapshot: "None" },
  {
    label: "Tools in one place",
    others: "Scattered across sites",
    snapshot: "One clean workspace",
  },
  { label: "Output ready for code", others: "Sometimes", snapshot: "Always" },
];

const stats = [
  { value: "3", label: "focused tools" },
  { value: "0", label: "sign-ups needed" },
  { value: "100%", label: "free to use" },
];

function SpeedVisual() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl bg-neutral-100 px-4 py-3 text-sm">
      <span className="text-neutral-500 line-through">4.2 MB</span>
      <span aria-hidden="true">→</span>
      <span className="font-medium text-neutral-900">780 KB</span>
      <span className="rounded-full bg-[#9F7E69] px-2.5 py-0.5 text-xs font-medium text-white">
        -81%
      </span>
      <span className="ml-auto text-xs text-neutral-500">in 0.8s</span>
    </div>
  );
}

function DevicesVisual() {
  return (
    <div
      aria-hidden="true"
      className="mt-6 flex items-end gap-4 text-neutral-300"
    >
      <div className="h-16 w-9 rounded-md border-2 border-current" />
      <div className="h-14 w-20 rounded-md border-2 border-current" />
      <div className="h-12 w-28 rounded-md border-2 border-current" />
    </div>
  );
}

export default function WhySnapshot() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } },
  };

  const item = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.45, ease: "easeOut" },
    },
  };

  return (
    <section className="font-inter bg-neutral-50">
      <div className="mx-auto overflow-x-clip px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 sm:text-sm">
            Why Snapshot
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
            Built to get out of your way
          </h2>
          <p className="mt-4 text-sm text-neutral-600 sm:text-base">
            No ads, no accounts, no waiting. Just fast tools that do one job
            well.
          </p>
        </div>

        {/* Bento grid */}
        <motion.div
          className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {reasons.map(
            ({ id, title, description, icon: Icon, wide, visual }) => (
              <motion.article
                key={id}
                variants={item}
                className={`flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 ${
                  wide ? "md:col-span-2" : ""
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100">
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 text-lg font-medium sm:text-xl">{title}</h3>
                <p className="mt-2 max-w-md text-sm text-neutral-600">
                  {description}
                </p>
                {visual === "speed" && <SpeedVisual />}
                {visual === "devices" && <DevicesVisual />}
              </motion.article>
            )
          )}
        </motion.div>

        {/* Comparison */}
        <div className="mt-16 md:mt-24">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Why not just use any online tool?
          </h3>

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-200">
                    <th scope="col" className="p-4 font-medium sm:px-6">
                      <span className="sr-only">Feature</span>
                    </th>
                    <th
                      scope="col"
                      className="p-4 font-medium text-neutral-500 sm:px-6"
                    >
                      Typical online tools
                    </th>
                    <th
                      scope="col"
                      className="bg-[#9F7E69]/10 p-4 font-semibold text-neutral-900 sm:px-6"
                    >
                      Snapshot
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(({ label, others, snapshot }) => (
                    <tr
                      key={label}
                      className="border-b border-neutral-100 last:border-b-0"
                    >
                      <th
                        scope="row"
                        className="p-4 font-medium text-neutral-800 sm:px-6"
                      >
                        {label}
                      </th>
                      <td className="p-4 text-neutral-500 sm:px-6">
                        <span className="flex items-center gap-2">
                          <XIcon
                            size={14}
                            aria-hidden="true"
                            className="shrink-0"
                          />
                          {others}
                        </span>
                      </td>
                      <td className="bg-[#9F7E69]/10 p-4 font-medium text-neutral-900 sm:px-6">
                        <span className="flex items-center gap-2">
                          <CheckIcon
                            size={14}
                            weight="bold"
                            aria-hidden="true"
                            className="shrink-0 text-[#9F7E69]"
                          />
                          {snapshot}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}