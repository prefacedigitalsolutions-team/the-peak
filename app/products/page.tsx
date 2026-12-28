import Catalogue from "@/components/Catalogue/Catalogue";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  const { brand } = await searchParams;

  return (
    <main>
      <Catalogue key={brand} brandSlug={brand} />
    </main>
  );
}