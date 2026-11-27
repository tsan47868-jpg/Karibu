import Image from "next/image";

type Props = { src: string; alt: string; size?: number };

export default function ProductImage({ src, alt, size = 46 }: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      style={{ borderRadius: 13, objectFit: "cover", background: "#eaf8f0", flexShrink: 0 }}
    />
  );
}
