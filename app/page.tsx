import home from "@/content/pages/home.json";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 font-sans">
      <main className="w-full max-w-3xl">
        <div className="flex flex-col items-start gap-6">
          <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
            Decap CMS + Next.js
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            {home.title}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600">
            {home.description}
          </p>
          <div className="flex flex-col gap-3 text-base font-medium sm:flex-row">
            <a
              className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-white transition-colors hover:bg-zinc-800"
              href={home.primaryButtonUrl}
            >
              {home.primaryButtonText}
            </a>
            <a
              className="inline-flex h-11 items-center justify-center rounded-md border border-zinc-300 px-5 text-zinc-950 transition-colors hover:bg-white"
              href={home.secondaryButtonUrl}
            >
              {home.secondaryButtonText}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
