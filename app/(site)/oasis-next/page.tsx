import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Oasis Next",
  description: "Oasis Next is coming soon. Stay tuned for event details and registration.",
};

export default function OasisNextPage() {
  return (
    <main className="pt-20 lg:pt-36 pb-12 lg:pb-20">
      <section className="px-4 lg:px-10 py-8">
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 rounded-4xl bg-foreground text-background px-6 py-16 text-center">
          <h1 className="font-heading text-5xl lg:text-8xl">Oasis Next</h1>
          <h2 className="font-heading text-3xl lg:text-5xl text-accent">Coming Soon</h2>
          <p className="max-w-xl text-base lg:text-lg">
            Stay tuned for event details and registration.
          </p>
        </div>
      </section>
    </main>
  );
}
