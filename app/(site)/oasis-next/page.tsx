import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Oasis Next",
  description: "Explore Oasis Next event details and registration.",
};

export default function OasisNextPage() {
  return (
    <main className="pt-20 lg:pt-36 pb-12 lg:pb-20">
      <section className="px-4 lg:px-10 py-8">
        <h1 className="sr-only">Oasis Next</h1>
        <iframe
          src="https://oasis-next.netlify.app"
          title="Oasis Next event details and registration"
          className="w-full h-[85svh] min-h-[500px] rounded-4xl border border-border bg-background"
        />
        <div className="mt-6 flex flex-col items-start gap-3">
          <p className="text-sm text-muted-foreground">
            Having trouble viewing the event page?
          </p>
          <Button asChild>
            <a href="https://oasis-next.netlify.app" target="_blank" rel="noopener noreferrer">
              Open Oasis Next in a new tab
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}
