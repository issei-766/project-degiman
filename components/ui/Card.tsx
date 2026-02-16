import Image from "next/image";
import Link from "next/link";

interface CardProps {
  href?: string;
  image?: string;
  imageAlt?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Card({
  href,
  image,
  imageAlt = "",
  children,
  className = "",
}: CardProps) {
  const cardContent = (
    <>
      {image && (
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="p-6">{children}</div>
    </>
  );

  const cardStyles = `bg-white rounded-xl shadow-md overflow-hidden transition-shadow hover:shadow-lg ${className}`;

  if (href) {
    return (
      <Link href={href} className={cardStyles}>
        {cardContent}
      </Link>
    );
  }

  return <div className={cardStyles}>{cardContent}</div>;
}
