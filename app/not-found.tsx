import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EF] px-4 text-center">
      <p className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#F75C9C]">
        Oops
      </p>
      <h1 className="mt-4 text-5xl font-heading text-[#1F2A44]">Page Not Found</h1>
      <p className="mt-3 max-w-md text-sm text-[#4a5a79]">
        This page may have been moved. Let’s get you back to the colorful gifts.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-[#F75C9C] px-6 py-3 text-sm font-bold text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}
