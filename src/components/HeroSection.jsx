import "@fontsource-variable/inter";
import { motion, useReducedMotion } from "motion/react";
import { PaintSvg, ImageSvg, ColorPaletteSvg, ResizeImageSvg, BgEffect } from "../utils/icons";

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-white pb-8 sm:pb-12">
      {/* Dots: only cover the top of the hero and fade out before the mockup */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[340px] w-full [mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)]"
        initial={reduceMotion ? false : { opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeOut" }}
      >
        <BgEffect className="h-full w-full" />
      </motion.div>

      {/* Blurred blobs: smaller on mobile, pinned with percentages instead of fixed offsets */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[5%] top-24 -z-10 h-24 w-24 rounded-full bg-[#9F7E69]/35 blur-3xl sm:h-40 sm:w-40 md:left-[8%]"
        animate={reduceMotion ? undefined : { x: [0, 18, 0], y: [0, -8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3%] top-92 -z-10 h-32 w-32 rounded-full bg-[#9F7E69]/30 blur-3xl sm:top-85 sm:h-40 sm:w-40 md:right-[8%]"
        animate={reduceMotion ? undefined : { x: [0, -16, 0], y: [0, 10, 0], scale: [1, 0.92, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      <div className="font-inter mx-auto w-full max-w-[540px] px-4 text-center sm:px-6 md:max-w-[620px]">
        <motion.h1
          className="mt-7 w-full text-4xl font-extralight tracking-wide sm:text-5xl sm:tracking-wider md:text-6xl"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          Your developer tools! compiled{" "}
          <span className="relative isolate inline-block whitespace-nowrap">
            <motion.span
              aria-hidden="true"
              className="absolute -left-2 -right-2 bottom-[0.06em] -z-10 h-[0.42em] -rotate-1 rounded-full bg-[#9F7E69]"
              initial={reduceMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
              style={{ transformOrigin: "left center" }}
            />
            into one tab
          </span>
        </motion.h1>

        <motion.p
          className="mt-3 text-sm text-neutral-500 sm:text-base"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
        >
          Three focused tools in one clean workspace, shrink your images,
          extract color palettes and craft CSS gradient, No signup, clutter just
          copy ready result.
        </motion.p>
      </div>

      {/* Mockup + floating icons */}
      <motion.div
        className="relative z-10 mx-auto mt-10 w-full max-w-[300px] px-4 sm:max-w-[420px] md:max-w-[520px] lg:max-w-[400px]"
        initial={reduceMotion ? false : { opacity: 0, y: 50, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src="/Images/snipkit-mockup.png"
          alt="SnipKit mockup"
          draggable="false"
          className="w-full [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
          animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [-0.25, 0.25, -0.25] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Left side: overlaps the mockup edge on mobile, sits outside it from sm up */}
        <div className="absolute left-0 top-6 -translate-x-1/2 -rotate-12 sm:left-auto sm:right-full sm:mr-6 sm:translate-x-0 md:mr-14">
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -10, 0], rotate: [-2, 3, -2] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ImageSvg className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16" />
          </motion.div>
        </div>
        <div className="absolute left-0 top-1/2 -translate-x-1/2 rotate-6 sm:left-auto sm:right-full sm:mr-4 sm:translate-x-0 md:mr-10">
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 9, 0], rotate: [2, -3, 2] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          >
            <PaintSvg className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
          </motion.div>
        </div>

        {/* Right side */}
        <div className="absolute right-0 top-10 translate-x-1/2 rotate-12 sm:right-auto sm:left-full sm:ml-6 sm:translate-x-0 md:ml-14">
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0], rotate: [2, -4, 2] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          >
            <ResizeImageSvg className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16" />
          </motion.div>
        </div>
        <div className="absolute right-0 top-2/3 translate-x-1/2 -rotate-6 sm:right-auto sm:left-full sm:ml-4 sm:translate-x-0 md:ml-10">
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 10, 0], rotate: [-2, 4, -2] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          >
            <ColorPaletteSvg className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}