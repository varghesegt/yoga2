import { MotionSection } from "@/components/MotionSection";
import { TestimonialCard } from "@/components/TestimonialCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what students say about their experience with our yoga practice. Real stories from real people.",
};

const testimonials = [
  {
    name: "Sarah M.",
    role: "Marketing Manager",
    location: "Bangalore, India",
    quote: "This practice has transformed how I manage stress. The gentle approach feels sustainable, and I always leave feeling more grounded and calm. It's become an essential part of my self-care routine.",
    rating: 5,
  },
  {
    name: "Raj K.",
    role: "Software Engineer",
    location: "Mumbai, India",
    quote: "After years of high-intensity yoga, I needed something kinder to my body. These sessions have helped me reconnect with movement in a meaningful way. The focus on nervous system regulation has been a game-changer.",
    rating: 5,
  },
  {
    name: "Priya S.",
    role: "Teacher",
    location: "Delhi, India",
    quote: "The nervous system-focused approach is exactly what I needed. I feel more balanced, less reactive, and more present in my daily life. The one-on-one sessions are incredibly personalized and supportive.",
    rating: 5,
  },
  {
    name: "Michael T.",
    role: "Entrepreneur",
    location: "London, UK",
    quote: "As someone with a busy schedule, the online sessions have been perfect. The teacher is knowledgeable, patient, and creates a practice that fits my needs. I've noticed significant improvements in my sleep and stress levels.",
    rating: 5,
  },
  {
    name: "Anita R.",
    role: "Therapist",
    location: "Bangalore, India",
    quote: "I recommend this practice to many of my clients. The therapeutic approach is trauma-informed and accessible. It's helped me manage my own anxiety while supporting others in their healing journeys.",
    rating: 5,
  },
  {
    name: "David L.",
    role: "Retired",
    location: "Chennai, India",
    quote: "At 65, I was hesitant to try yoga, but this gentle approach made it accessible. The focus on breathing and slow movement has improved my flexibility and reduced my chronic pain. I'm grateful for this practice.",
    rating: 5,
  },
  {
    name: "Emma W.",
    role: "Student",
    location: "Pune, India",
    quote: "The small group classes are perfect. I get personalized attention while enjoying the community aspect. The teacher creates a safe, non-judgmental space where I can explore movement at my own pace.",
    rating: 5,
  },
  {
    name: "James P.",
    role: "Corporate Executive",
    location: "Hyderabad, India",
    quote: "Corporate yoga sessions have been a hit with our team. It's reduced workplace stress and improved team cohesion. The sessions are well-structured and adaptable to different fitness levels.",
    rating: 5,
  },
  {
    name: "Lisa C.",
    role: "New Parent",
    location: "Bangalore, India",
    quote: "Finding time for self-care as a new parent is challenging, but these short reset sessions fit perfectly into my schedule. They help me manage the stress of parenting while taking care of myself.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-sage-800 mb-6">
              What Students Say
            </h1>
            <p className="text-lg text-grey-600 leading-relaxed">
              Real stories from real people who have found peace, healing, and
              balance through their practice.
            </p>
          </MotionSection>
        </div>
      </section>

      {/* Testimonials Grid */}
      <MotionSection className="section-padding bg-beige-50" delay={0.1}>
        <div className="section-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard key={idx} {...testimonial} />
            ))}
          </div>
        </div>
      </MotionSection>

      {/* CTA */}
      <MotionSection className="section-padding bg-white" delay={0.2}>
        <div className="section-max text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-grey-600 mb-8 max-w-2xl mx-auto">
            Join our community of students who have discovered the benefits of a
            calm, sustainable yoga practice.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-sage-600 text-white rounded-full text-base font-medium hover:bg-sage-700 transition-colors"
          >
            Book a Discovery Call
          </a>
        </div>
      </MotionSection>
    </>
  );
}

