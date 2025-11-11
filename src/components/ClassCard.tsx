import Link from "next/link";

interface ClassCardProps {
  title: string;
  description: string;
  level: string;
  duration: string;
  price: string;
  href?: string;
}

export function ClassCard({
  title,
  description,
  level,
  duration,
  price,
  href = "/contact",
}: ClassCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow border border-beige-200 h-full flex flex-col">
      <div className="flex-1">
        <h3 className="text-xl font-serif font-medium text-sage-700 mb-3">
          {title}
        </h3>
        <p className="text-grey-600 text-sm mb-4 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-3 mb-6">
          <span className="px-3 py-1 bg-beige-100 text-beige-800 text-xs font-medium rounded-full">
            {level}
          </span>
          <span className="px-3 py-1 bg-beige-100 text-beige-800 text-xs font-medium rounded-full">
            {duration}
          </span>
        </div>
        <p className="text-lg font-semibold text-sage-700 mb-6">{price}</p>
      </div>
      <Link
        href={href}
        className="block w-full text-center px-4 py-3 bg-sage-600 text-white rounded-full text-sm font-medium hover:bg-sage-700 transition-colors"
      >
        Book this plan
      </Link>
    </div>
  );
}

