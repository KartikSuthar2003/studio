import type { Metadata } from "next";
import {
  StudioExperience,
  StudioFooter,
  StudioHeader,
  StudioWork,
} from "@/components/studio";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected digital products, websites and identity systems.",
};

export default function WorkPage() {
  return (
    <StudioExperience>
      <StudioHeader />
      <main>
        <StudioWork />
      </main>
      <StudioFooter />
    </StudioExperience>
  );
}
