import {
  StudioCollage,
  StudioCollections,
  StudioExperience,
  StudioHeader,
  StudioHero,
  StudioShowcase,
} from "@/components/studio";

export default function HomePage() {
  return (
    <StudioExperience>
      <StudioHeader />
      <main>
        <StudioHero />
        <StudioShowcase />
        <StudioCollections />
        <StudioCollage />
      </main>
    </StudioExperience>
  );
}
