import { useState } from "react";
import { ImagesIcon } from "@phosphor-icons/react";

const ACCEPTED = ["image/png", "image/jpeg", "image/webp"];

// Shared textured button style (grain + gradient + glow + press effect)
const textured =
  "inline-flex items-center justify-center gap-2 text-white border border-white/15 " +
  "[background-image:url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27120%27%20height=%27120%27%3E%3Cfilter%20id=%27n%27%3E%3CfeTurbulence%20type=%27fractalNoise%27%20baseFrequency=%27.85%27%20numOctaves=%273%27/%3E%3C/filter%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20filter=%27url(%23n)%27%20opacity=%27.22%27/%3E%3C/svg%3E'),linear-gradient(180deg,#b0907c_0%,#9f7e69_50%,#7d5f4d_100%)] " +
  "[background-blend-mode:overlay,normal] " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_16px_rgba(159,126,105,0.45)] " +
  "transition-[transform,box-shadow,filter] duration-75 hover:brightness-110 " +
  "active:translate-y-px active:shadow-[inset_0_2px_8px_rgba(0,0,0,0.4),0_0_8px_rgba(159,126,105,0.3)] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F7E69] " +
  "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100";

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const toBlob = (canvas, quality) =>
  new Promise((resolve) => canvas.toBlob(resolve, "image/webp", quality));

/*
  Gets an image under `targetBytes`:
  1. At the current size, search for the highest quality that fits.
  2. If even the lowest quality is too big, shrink the dimensions and retry.
*/
async function compressToTarget(file, targetBytes) {
  // Already small enough, nothing to do
  if (file.size <= targetBytes) return { blob: file, resized: false };

  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  let scale = 1;

  try {
    for (let attempt = 0; attempt < 12; attempt++) {
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

      // Lowest quality at this size: if it still doesn't fit, shrink and retry
      const smallest = await toBlob(canvas, 0.05);
      if (!smallest) throw new Error("Could not compress this image.");

      if (smallest.size <= targetBytes) {
        // Binary search for the best quality that still fits
        let best = smallest;
        let low = 0.05;
        let high = 1;
        for (let i = 0; i < 7; i++) {
          const mid = (low + high) / 2;
          const blob = await toBlob(canvas, mid);
          if (blob && blob.size <= targetBytes) {
            best = blob;
            low = mid;
          } else {
            high = mid;
          }
        }
        return { blob: best, resized: scale < 1 };
      }

      // Shrink by how far off we are (at least 10%, at most 50% per step)
      const ratio = Math.sqrt(targetBytes / smallest.size) * 0.95;
      scale *= Math.min(0.9, Math.max(0.5, ratio));
    }
    throw new Error("Target is too small for this image.");
  } finally {
    bitmap.close();
  }
}

export default function ImageCompressor() {
  const [items, setItems] = useState([]); // { file, url?, size?, resized?, error? }
  const [targetValue, setTargetValue] = useState("200");
  const [unit, setUnit] = useState("KB");
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const targetBytes =
    Number(targetValue) * (unit === "MB" ? 1024 * 1024 : 1024);
  const validTarget = targetBytes >= 1024; // at least 1 KB

  const addFiles = (fileList) => {
    const valid = Array.from(fileList).filter((f) => ACCEPTED.includes(f.type));
    setItems((prev) => [...prev, ...valid.map((file) => ({ file }))]);
  };

  const handleCompress = async () => {
    setLoading(true);
    const next = [];
    for (const { file } of items) {
      try {
        const { blob, resized } = await compressToTarget(file, targetBytes);
        next.push({
          file,
          url: URL.createObjectURL(blob),
          size: blob.size,
          resized,
          ext: blob === file ? file.name.split(".").pop() : "webp",
        });
      } catch (err) {
        next.push({ file, error: err.message });
      }
    }
    setItems(next);
    setLoading(false);
  };

  return (
    <div className="font-inter px-4 pb-16">
      <h1 className="mt-8 text-center text-2xl font-medium sm:text-3xl">
        SnipTools Image Compressor
      </h1>
      <p className="mx-auto mt-3 max-w-md text-center text-sm text-neutral-600 sm:text-base">
        Compress your images to your desired sizes without unnecessary quality
        loss.
      </p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`mx-auto mt-9 flex min-h-64 w-full max-w-[500px] flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-6 text-center transition-colors ${
          isDragging ? "border-[#9F7E69] bg-[#9F7E69]/10" : "border-neutral-300"
        }`}
      >
        <p className="text-neutral-700">Drag and drop your images</p>

        <input
          type="file"
          id="image-upload"
          accept={ACCEPTED.join(",")}
          multiple
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
          className="peer sr-only"
        />
        <label
          htmlFor="image-upload"
          className={`${textured} cursor-pointer rounded-sm px-6 py-2 text-sm font-medium peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#9F7E69]`}
        >
          <ImagesIcon size={18} aria-hidden="true" />
          Upload
        </label>
      </div>

      <p className="pt-2 text-center text-sm text-neutral-500">
        PNG, JPG, WEBP supported
      </p>

      {items.length > 0 && (
        <div className="mx-auto mt-8 w-full max-w-[500px]">
          <label htmlFor="target" className="text-sm font-medium">
            Compress each image to under
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="target"
              type="number"
              min="1"
              step="any"
              inputMode="decimal"
              value={targetValue}
              onChange={(e) => setTargetValue(e.target.value)}
              className="w-full rounded-sm border border-neutral-300 px-3 py-2 text-sm"
            />
            <select
              aria-label="Size unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="rounded-sm border border-neutral-300 bg-white px-3 py-2 text-sm"
            >
              <option>KB</option>
              <option>MB</option>
            </select>
          </div>
          {!validTarget && (
            <p className="mt-1 text-xs text-red-600">Enter at least 1 KB.</p>
          )}

          <ul className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200 text-sm">
            {items.map(({ file, url, size, resized, error, ext }, i) => (
              <li key={i} className="flex items-center justify-between gap-4 py-3">
                <span className="truncate">{file.name}</span>
                <span className="flex shrink-0 items-center gap-3 text-neutral-500">
                  {error ? (
                    <span className="text-red-600">{error}</span>
                  ) : (
                    <>
                      {formatSize(file.size)}
                      {url && ` → ${formatSize(size)}`}
                      {resized && (
                        <span className="text-xs text-amber-700">resized</span>
                      )}
                    </>
                  )}
                  {url && (
                    <a
                      href={url}
                      download={`${file.name.replace(/\.[^.]+$/, "")}.${ext}`}
                      className="font-medium text-[#9F7E69] hover:underline"
                    >
                      Download
                    </a>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleCompress}
            disabled={loading || !validTarget}
            className={`${textured} mt-6 w-full rounded-sm px-6 py-3 text-sm font-medium`}
          >
            {loading ? "Compressing…" : "Compress"}
          </button>

          <button
            type="button"
            onClick={() => setItems([])}
            disabled={loading}
            className="mt-3 w-full text-sm text-neutral-500 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}