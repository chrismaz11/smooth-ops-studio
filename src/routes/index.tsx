import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Credibility } from "@/components/site/Credibility";
import { Automate } from "@/components/site/Automate";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Results } from "@/components/site/Results";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LakeEdge Labs — Automate the busywork. Get back to business." },
      {
        name: "description",
        content:
          "LakeEdge Labs builds custom automated workflows for small businesses—so operations run smoother, faster, and with fewer mistakes.",
      },
      { property: "og:title", content: "LakeEdge Labs — Workflow automation studio" },
      {
        property: "og:description",
        content: "Custom automated workflows for small businesses. Save hours, cut errors, get back to running the business.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Credibility />
      <Automate />
      <HowItWorks />
      <Results />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
