import Image from "next/image";
import styles from "./ImageRow.module.css";

interface RowImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Two or more screens side by side at equal width (stacked on narrow screens), e.g. related pages of a site. */
export function ImageRow({ images, maxWidth = 680 }: { images: RowImage[]; maxWidth?: number }) {
  return (
    <figure className={styles.row} style={{ maxWidth }}>
      {images.map((image) => (
        <Image
          key={image.src}
          className={styles.image}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={`(max-width: 600px) 100vw, ${Math.round(maxWidth / images.length)}px`}
        />
      ))}
    </figure>
  );
}
