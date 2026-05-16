import { MasonryGallery } from "@/components/home/gallery/masonry-gallery";
import { SectionTitle } from "@/components/section-title";
import { SiteShell } from "@/components/site-shell";
import { getGalleryImages } from "@/lib/data";

export default async function GalleryPage() {
  const gallery = await getGalleryImages();

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-32">
        <SectionTitle
          eyebrow="Gallery"
          title="Handmade Mirror Art Gallery"
          subtitle="Filter by occasion and view every design in full-size lightbox."
        />
        <div className="mt-8">
          <MasonryGallery images={gallery} />
        </div>
      </section>
    </SiteShell>
  );
}
