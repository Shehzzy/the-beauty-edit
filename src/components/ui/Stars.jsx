import { Star } from 'lucide-react';

export default function Stars({ rating = 5, max = 5 }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Rated ${rating} out of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          strokeWidth={1.5}
          className={`size-4 ${i < rating ? 'fill-gold text-gold' : 'text-beige'}`}
        />
      ))}
    </div>
  );
}
