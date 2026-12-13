import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import ProductCard from "@/components/products/ProductCard";
import CategoryList from "@/components/products/CategoryList";
import { featured } from "@/content/home";
import { products } from "@/content/products";

/** Product categories, with the first four products shown as cards (2 × 2, or one row on wide screens). */
export default function FeaturedProducts() {
  const shown = products.slice(0, 4);

  return (
    <section aria-labelledby="featured-title" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow={featured.eyebrow}
          id="featured-title"
          title={featured.title}
          intro={featured.intro}
        />

        <CategoryList className="mx-auto mt-16 max-w-5xl" />

        <ul className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:gap-x-12 xl:grid-cols-4 xl:gap-x-10">
          {shown.map((product, i) => (
            <li key={product.slug}>
              <Reveal delay={i * 0.08}>
                <ProductCard product={product} sizes="(min-width: 1280px) 12vw, (min-width: 640px) 26vw, 50vw" />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-16 text-center">
          <LinkButton href="/products" variant="secondary">
            View all products
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
