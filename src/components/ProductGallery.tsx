import Image from "next/image";

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  alt: string;
}

interface ProductGalleryProps {
  items: GalleryItem[];
}

export function ProductGallery({ items }: ProductGalleryProps) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <article
          key={item.id}
          className="group animate-fade-rise overflow-hidden rounded-[1.8rem] border border-white/10 bg-[var(--color-surface-elevated)] shadow-[0_22px_45px_rgba(0,0,0,0.35)]"
          style={{ animationDelay: `${120 + index * 80}ms` }}
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(7,5,4,0.72))]" />
          </div>
          <div className="px-5 py-5">
            <h3 className="font-serif text-2xl text-[var(--color-cream)]">
              {item.title}
            </h3>
          </div>
        </article>
      ))}
    </div>
  );
}
