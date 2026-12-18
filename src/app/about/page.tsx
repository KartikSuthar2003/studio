import type { Metadata } from "next";
import { StudioAbout, StudioExperience, StudioHeader } from "@/components/studio";

export const metadata: Metadata = {
  title: "About",
  description: "A digital product and design studio: how we think and what we make.",
};

export default function AboutPage() {
  return (
    <StudioExperience>
      <StudioHeader />
      <main>
        <StudioAbout />
      </main>
    </StudioExperience>
  );
}
