import { createFileRoute } from "@tanstack/react-router";
import { ThemeToggle } from "@/components/birthday/ThemeToggle";
import { ParticleBackground } from "@/components/birthday/ParticleBackground";
import { Hero } from "@/components/birthday/Hero";
import { Timeline } from "@/components/birthday/Timeline";
import { Gallery } from "@/components/birthday/Gallery";
import { Letter } from "@/components/birthday/Letter";
import { Wishes } from "@/components/birthday/Wishes";
import { birthdayConfig } from "@/lib/birthday-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Happy Birthday, ${birthdayConfig.name}!` },
      { name: "description", content: `A tiny corner of the internet built just for ${birthdayConfig.name}'s birthday — letters, photos, wishes, and confetti.` },
      { property: "og:title", content: `Happy Birthday, ${birthdayConfig.name}!` },
      { property: "og:description", content: "A handcrafted birthday surprise — built with love." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleBackground />
      <ThemeToggle />
      <main className="relative z-10">
        <Hero />
        <Timeline />
        <Gallery />
        <Letter />
        <Wishes />
        <footer className="relative py-16 text-center text-sm text-muted-foreground">
          <p className="font-display italic text-lg text-gradient-festive">
            made with stupid amounts of love ✦
          </p>
          <p className="mt-2">for {birthdayConfig.name}, today and always.</p>
        </footer>
      </main>
    </div>
  );
}
