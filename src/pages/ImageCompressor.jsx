import { useState } from "react";
import { ImagesIcon } from "@phosphor-icons/react";

const ACCEPTED = ["image/png", "image/jpeg", "image/webp"];

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ImageCompressor() {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList);
    const valid = incoming.filter((file) => ACCEPTED.includes(file.type));

    setError(
      valid.length < incoming.length
        ? "Some files were skipped. Only PNG, JPG, and WEBP are supported."
        : ""
    );
    setFiles((prev) => [...prev, ...valid]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const handleChange = (e) => {
    addFiles(e.target.files);
    e.target.value = ""; // lets the same file be picked again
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
        onDrop={handleDrop}
        className={`mx-auto mt-9 flex min-h-64 w-full max-w-[500px] flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-6 text-center transition-colors sm:min-h-80 ${
          isDragging
            ? "border-[#9F7E69] bg-[#9F7E69]/10"
            : "border-neutral-300 bg-white"
        }`}
      >
        <ImagesIcon size={40} className="text-neutral-400" aria-hidden="true" />
        <p className="text-neutral-700">
          {isDragging ? "Drop your images here" : "Drag and drop your images"}
        </p>
        <p className="text-sm text-neutral-400">or</p>

        {/* sr-only keeps the input reachable by keyboard; "hidden" does not */}
        <input
          type="file"
          id="image-upload"
          accept={ACCEPTED.join(",")}
          multiple
          onChange={handleChange}
          className="peer sr-only"
        />
        <label
          htmlFor="image-upload"
          className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#9F7E69] px-6 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#9F7E69]"
        >
          <ImagesIcon size={18} aria-hidden="true" />
          Upload
        </label>
      </div>

      <p className="pt-2 text-center text-sm text-neutral-500">
        PNG, JPG, WEBP supported
      </p>

      {error && (
        <p role="alert" className="pt-2 text-center text-sm text-red-600">
          {error}
        </p>
      )}

      {files.length > 0 && (
        <ul className="mx-auto mt-8 w-full max-w-[500px] divide-y divide-neutral-100 rounded-lg border border-neutral-200 bg-white text-sm">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${file.lastModified}-${i}`}
              className="flex items-center justify-between gap-4 px-4 py-3"
            >
              <span className="truncate">{file.name}</span>
              <span className="shrink-0 text-neutral-500">
                {formatSize(file.size)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}