import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Grace Wall",
};

export default function GracePage() {
  return (
    <main className="pt-20 lg:pt-36 pb-12 lg:pb-20">
      <section className="px-4 lg:px-10 py-8">
        <div className="flex flex-col gap-6 mb-8">
          <h1 className="font-heading text-4xl lg:text-6xl">Grace Wall</h1>
          <p className="text-base lg:text-lg text-muted-foreground">
            Join us in giving thanks for all God has done.
          </p>
        </div>
        <iframe
          src="https://grace-wall.vercel.app"
          title="BLW Oasis Grace Wall"
          className="w-full h-[80svh] min-h-[500px] rounded-4xl border border-border bg-background"
        />
        <div className="mt-6 flex flex-col items-start gap-3">
          <p className="text-sm text-muted-foreground">
            Having trouble viewing the wall?
          </p>
          <Button asChild>
            <a href="https://grace-wall.vercel.app" target="_blank" rel="noopener noreferrer">
              Open Grace Wall in a new tab
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}
