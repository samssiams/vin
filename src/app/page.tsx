import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Reasons } from "@/components/Reasons";
import { Letter } from "@/components/Letter";
import { Finale } from "@/components/Finale";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Story />
      <Reasons />
      <Letter />
      <Finale />
    </main>
  );
}
