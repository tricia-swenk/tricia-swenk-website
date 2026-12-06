import Image from "next/image";
import { findPhoto } from "@/lib/photos";

/**
 * Shows your photo if it's in public/images, otherwise a tasteful "TS" placeholder.
 * name = the file name without the ending (e.g. "headshot" for headshot.jpg)
 */
export default function Photo({
  name,
  alt,
  shape,
  sizes,
  priority = false,
}: {
  name: string;
  alt: string;
  shape: "circle" | "rounded";
  sizes: string;
  priority?: boolean;
}) {
  const src = findPhoto(name);

  return (
    <div className={`photo photo-${shape}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      ) : (
        // PHOTO PLACEHOLDER: upload public/images/{name}.jpg to replace this
        <div className="photo-placeholder" role="img" aria-label={`${alt} (placeholder)`}>
          <span>TS</span>
        </div>
      )}
    </div>
  );
}
