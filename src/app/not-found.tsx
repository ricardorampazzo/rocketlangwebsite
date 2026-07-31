import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950">
          Page Not Found
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The page you requested is not available. Use the navigation to continue reading the
          language-learning guide.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
