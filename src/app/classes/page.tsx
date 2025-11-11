import { MotionSection } from "@/components/MotionSection";
import { ClassCard } from "@/components/ClassCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Classes",
  description:
    "Explore our class offerings: private sessions, small groups, corporate yoga, therapeutic sessions, and workshops. All tailored to your needs.",
};

export default function Classes() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-sage-800 mb-6">
              Class Offerings
            </h1>
            <p className="text-lg text-grey-600 leading-relaxed">
              Choose the format that works best for you. All sessions are
              tailored to your needs, goals, and schedule.
            </p>
          </MotionSection>
        </div>
      </section>

      {/* Classes Grid */}
      <MotionSection className="section-padding bg-beige-50" delay={0.1}>
        <div className="section-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ClassCard
              title="1:1 Private Sessions"
              description="Personalized attention and a practice designed specifically for your body, goals, and schedule. Perfect for beginners, injury recovery, or those seeking individualized guidance."
              level="All Levels"
              duration="60-90 min"
              price="Custom Pricing"
              href="/contact"
            />
            <ClassCard
              title="Small Group Classes"
              description="Intimate groups of 4-6 students for personalized guidance in a supportive community setting. Great for friends, colleagues, or those who enjoy practicing with others."
              level="All Levels"
              duration="60 min"
              price="Custom Pricing"
              href="/contact"
            />
            <ClassCard
              title="Corporate Yoga"
              description="Bring yoga to your workplace. Sessions designed to reduce stress, improve focus, and support employee well-being. Available for teams and organizations."
              level="All Levels"
              duration="45-60 min"
              price="Custom Pricing"
              href="/contact"
            />
            <ClassCard
              title="Therapeutic / Restorative"
              description="Gentle, restorative practice focused on healing, pain management, and nervous system regulation. Ideal for those recovering from injury or managing chronic conditions."
              level="Gentle"
              duration="60-75 min"
              price="Custom Pricing"
              href="/contact"
            />
            <ClassCard
              title="Short Resets"
              description="Quick 20-30 minute sessions perfect for busy schedules. Focus on breathwork, gentle movement, and nervous system regulation. Great for mid-day breaks."
              level="All Levels"
              duration="20-30 min"
              price="Custom Pricing"
              href="/contact"
            />
            <ClassCard
              title="Workshops & Series"
              description="Deep dive into specific topics like stress management, sleep support, or foundational movement. Multi-week series or single-day workshops available."
              level="All Levels"
              duration="Varies"
              price="Custom Pricing"
              href="/contact"
            />
          </div>
        </div>
      </MotionSection>

      {/* CTA Section */}
      <MotionSection className="section-padding bg-white" delay={0.2}>
        <div className="section-max text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-4">
            Ready to Begin?
          </h2>
          <p className="text-grey-600 mb-8 max-w-2xl mx-auto">
            Book a free discovery call to discuss your goals and find the right
            class format for you.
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

