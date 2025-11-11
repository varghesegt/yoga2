interface TestimonialCardProps {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating?: number;
}

export function TestimonialCard({
  name,
  role,
  location,
  quote,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-beige-200 h-full flex flex-col">
      {rating > 0 && (
        <div className="flex gap-1 mb-4">
          {[...Array(rating)].map((_, i) => (
            <span key={i} className="text-sage-500 text-lg">
              ★
            </span>
          ))}
        </div>
      )}
      <blockquote className="text-grey-700 mb-6 flex-1 leading-relaxed">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="border-t border-beige-200 pt-4">
        <p className="font-medium text-grey-900">{name}</p>
        <p className="text-sm text-grey-600">
          {role} • {location}
        </p>
      </div>
    </div>
  );
}

