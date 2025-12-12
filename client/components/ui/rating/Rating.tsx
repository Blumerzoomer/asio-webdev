import Image from "next/image";

interface RatingProps {
  rating: number;
  maxRating?: number;
}

export default function Rating({ rating, maxRating = 5 }: RatingProps) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxRating }).map((_, index) => (
        <Image
          key={index}
          src="/images/mastery/star-rating.svg"
          alt="star"
          width={23}
          height={22}
          className={index < rating ? "opacity-100" : "opacity-30"}
        />
      ))}
    </div>
  );
}

