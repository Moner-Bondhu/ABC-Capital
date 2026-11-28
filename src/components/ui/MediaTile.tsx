import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A rounded image tile with a slight zoom on hover and a caption over the bottom.
 * With no image it falls back to a navy tile with the name set in serif.
 */
export function MediaTile({
  href,
  external,
  image,
  title,
  caption,
  aspect = "aspect-square",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  className,
}: {
  href: string;
  external?: boolean;
  image?: string;
  title: string;
  caption?: ReactNode;
  aspect?: string;
  sizes?: string;
  className?: string;
}) {
  const inner = (
    <>
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center bg-navy-2 p-6 text-center font-display text-3xl font-light text-white transition-transform duration-500 ease-out group-hover:scale-105">
          {title}
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-5 pt-16 text-white">
        <span className="block text-lg font-medium">{title}</span>
        {caption && <span className="mt-0.5 block text-sm text-white/80">{caption}</span>}
      </span>
    </>
  );

  const cls = cn("group relative block overflow-hidden rounded-2xl bg-surface-2", aspect, className);
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
