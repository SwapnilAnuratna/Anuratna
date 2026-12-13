import Container from "@/components/ui/Container";
import PageHeader from "@/components/sections/PageHeader";
import ArticleCard from "@/components/journal/ArticleCard";
import Reveal from "@/components/motion/Reveal";
import { createMetadata } from "@/lib/seo";
import { articles } from "@/content/journal";

export const metadata = createMetadata({
  title: "Recipes & Spice Journal",
  description:
    "Recipes, spice guides and kitchen notes from Anuratna — practical ways to cook with ginger, garlic, red chilli and turmeric powders.",
  path: "/journal",
});

export default function JournalPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: "Recipes & Spice Journal", href: "/journal" }]}
        eyebrow="Recipes & Spice Journal"
        title="Stories from the spice kitchen"
        intro="Recipes, spice guides and practical kitchen notes for cooking with ginger, garlic, red chilli and turmeric."
      />

      <section aria-label="Articles" className="bg-cream py-16 sm:py-24">
        <Container>
          <Reveal>
            <ArticleCard article={featured} headingLevel="h2" size="lg" className="max-w-3xl" />
          </Reveal>

          {/* Three across when that fills the rows evenly, otherwise two (e.g. four articles as a 2×2 grid) */}
          <ul className={`mt-20 grid gap-x-10 gap-y-14 md:grid-cols-2 ${rest.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
            {rest.map((article, i) => (
              <li key={article.slug}>
                <Reveal delay={i * 0.06} className="h-full">
                  <ArticleCard article={article} headingLevel="h2" />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
