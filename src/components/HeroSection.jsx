import "@fontsource-variable/inter";
import { PaintSvg, ImageSvg, ColorPaletteSvg, ResizeImageSvg, BgEffect } from "../utils/icons";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-8 sm:pb-12">
      {/* Dots: only cover the top of the hero and fade out before the mockup */}
      <BgEffect className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[340px] w-full [mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)]" />

      {/* Blurred blobs: smaller on mobile, pinned with percentages instead of fixed offsets */}
      <div className="pointer-events-none absolute left-[5%] top-24 -z-10 h-24 w-24 bg-[#9F7E69] blur-3xl sm:h-40 sm:w-40 md:left-[8%]" />
      <div className="pointer-events-none absolute right-[3%] top-92 -z-10 h-32 w-32 bg-[#9F7E69] blur-3xl sm:top-85 sm:h-40 sm:w-40 md:right-[8%]" />

      <div className="font-inter mx-auto w-full max-w-[540px] px-4 text-center sm:px-6 md:max-w-[620px]">
        <h1 className="mt-7 w-full text-4xl font-extralight tracking-wide sm:text-5xl sm:tracking-wider md:text-6xl">
          Your developer tools! compiled{" "}
          <span className="relative isolate inline-block whitespace-nowrap">
            <span
              aria-hidden="true"
              className="absolute -left-2 -right-2 bottom-[0.06em] -z-10 h-[0.42em] -rotate-1 rounded-full bg-[#9F7E69]"
            />
            into one tab
          </span>
        </h1>

        <p className="mt-3 text-sm text-neutral-500 sm:text-base">
          Three focused tools in one clean workspace, shrink your images,
          extract color palettes and craft CSS gradient, No signup, clutter just
          copy ready result.
        </p>
      </div>

      {/* Mockup + floating icons */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-[300px] px-4 sm:max-w-[420px] md:max-w-[520px] lg:max-w-[400px]">
        <img
          src="/Images/snipkit-mockup.png"
          alt="SnipKit mockup"
          draggable="false"
          className="w-full [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
        />

        {/* Left side: overlaps the mockup edge on mobile, sits outside it from sm up */}
        <div className="absolute left-0 top-6 -translate-x-1/2 -rotate-12 sm:left-auto sm:right-full sm:mr-6 sm:translate-x-0 md:mr-14">
          <ImageSvg className="animate-float h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16" />
        </div>
        <div className="absolute left-0 top-1/2 -translate-x-1/2 rotate-6 sm:left-auto sm:right-full sm:mr-4 sm:translate-x-0 md:mr-10">
          <PaintSvg
            className="animate-float h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14"
            style={{ animationDelay: "1s" }}
          />
        </div>

        {/* Right side */}
        <div className="absolute right-0 top-10 translate-x-1/2 rotate-12 sm:right-auto sm:left-full sm:ml-6 sm:translate-x-0 md:ml-14">
          <ResizeImageSvg
            className="animate-float h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16"
            style={{ animationDelay: "0.5s" }}
          />
        </div>
        <div className="absolute right-0 top-2/3 translate-x-1/2 -rotate-6 sm:right-auto sm:left-full sm:ml-4 sm:translate-x-0 md:ml-10">
          <ColorPaletteSvg
            className="animate-float h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14"
            style={{ animationDelay: "1.5s" }}
          />
        </div>
      </div>
    </section>
  );
}