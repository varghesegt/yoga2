import Link from "next/link";
import { MotionSection } from "@/components/MotionSection";
import { ClassCard } from "@/components/ClassCard";
import { TestimonialCard } from "@/components/TestimonialCard";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sage-100 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-beige-100 rounded-full blur-3xl opacity-30"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-sage-800 mb-6 leading-tight">
              Discover a Calm, Sustainable Yoga Practice
            </h1>
            <p className="text-lg sm:text-xl text-grey-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              Designed for your nervous system. Gentle, supportive, and
              accessible to all levels. Experience yoga that meets you where you
              are.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-sage-600 text-white rounded-full text-base font-medium hover:bg-sage-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Book a Free Discovery Call
            </Link>
          </MotionSection>
        </div>
      </section>

      {/* About Teaser */}
      <MotionSection className="section-padding bg-white">
        <div className="section-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-6">
                A Nervous System Friendly Approach
              </h2>
              <p className="text-grey-600 mb-4 leading-relaxed">
                My practice is rooted in understanding how yoga interacts with
                your nervous system. Rather than pushing through discomfort, we
                work with your body&apos;s natural rhythms to create a
                sustainable, healing practice.
              </p>
              <p className="text-grey-600 mb-6 leading-relaxed">
                Whether you&apos;re recovering from injury, managing stress, or
                simply seeking a gentler approach to movement, my classes are
                designed to support your unique journey.
              </p>
              <Link
                href="/about"
                className="inline-block text-sage-600 font-medium hover:text-sage-700 transition-colors"
              >
                Learn more about my approach →
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-beige-100 flex items-center justify-center">
                <span className="text-grey-400 text-sm">Photo placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Class Types */}
      <MotionSection className="section-padding bg-beige-50" delay={0.1}>
        <div className="section-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-4">
              Class Offerings
            </h2>
            <p className="text-grey-600 max-w-2xl mx-auto">
              Choose the format that works best for you. All sessions are
              tailored to your needs and goals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ClassCard
              title="1:1 Private Sessions"
              description="Personalized attention and a practice designed specifically for your body, goals, and schedule."
              level="All Levels"
              duration="60-90 min"
              price="Custom"
            />
            <ClassCard
              title="Small Group Classes"
              description="Intimate groups of 4-6 students for personalized guidance in a supportive community setting."
              level="All Levels"
              duration="60 min"
              price="Custom"
            />
            <ClassCard
              title="Therapeutic Sessions"
              description="Gentle, restorative practice focused on healing, pain management, and nervous system regulation."
              level="Gentle"
              duration="60-75 min"
              price="Custom"
            />
          </div>
          <div className="text-center mt-10">
            <Link
              href="/classes"
              className="inline-block text-sage-600 font-medium hover:text-sage-700 transition-colors"
            >
              View all class types →
            </Link>
          </div>
        </div>
      </MotionSection>

      {/* Testimonials Preview */}
      <MotionSection className="section-padding bg-white" delay={0.2}>
        <div className="section-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-4">
              What Students Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TestimonialCard
              name="Sarah M."
              role="Marketing Manager"
              location="Bangalore, India"
              quote="This practice has transformed how I manage stress. The gentle approach feels sustainable, and I always leave feeling more grounded and calm."
              rating={5}
            />
            <TestimonialCard
              name="Raj K."
              role="Software Engineer"
              location="Mumbai, India"
              quote="After years of high-intensity yoga, I needed something kinder to my body. These sessions have helped me reconnect with movement in a meaningful way."
              rating={5}
            />
            <TestimonialCard
              name="Priya S."
              role="Teacher"
              location="Delhi, India"
              quote="The nervous system-focused approach is exactly what I needed. I feel more balanced, less reactive, and more present in my daily life."
              rating={5}
            />
          </div>
          <div className="text-center mt-10">
            <Link
              href="/testimonials"
              className="inline-block text-sage-600 font-medium hover:text-sage-700 transition-colors"
            >
              Read more testimonials →
            </Link>
          </div>
        </div>
      </MotionSection>

      {/* How It Works */}
      <MotionSection className="section-padding bg-beige-50" delay={0.3}>
        <div className="section-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-4">
              How It Works
            </h2>
            <p className="text-grey-600 max-w-2xl mx-auto">
              Getting started is simple. We&apos;ll work together to create a
              practice that fits your life.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-serif text-sage-700">1</span>
              </div>
              <h3 className="text-xl font-serif font-medium text-sage-800 mb-3">
                Discovery Call
              </h3>
              <p className="text-grey-600 text-sm leading-relaxed">
                We&apos;ll chat about your goals, experience, and what you hope
                to gain from your practice. This helps me understand how to best
                support you.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-serif text-sage-700">2</span>
              </div>
              <h3 className="text-xl font-serif font-medium text-sage-800 mb-3">
                Customized Plan
              </h3>
              <p className="text-grey-600 text-sm leading-relaxed">
                Based on our conversation, I&apos;ll design a practice plan
                tailored to your needs, schedule, and preferences. We&apos;ll
                choose the format that works best for you.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-serif text-sage-700">3</span>
              </div>
              <h3 className="text-xl font-serif font-medium text-sage-800 mb-3">
                Ongoing Practice
              </h3>
              <p className="text-grey-600 text-sm leading-relaxed">
                We&apos;ll begin your practice with regular sessions, adjusting
                as needed. The goal is sustainable, long-term well-being that
                grows with you.
              </p>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-sage-600 text-white rounded-full text-base font-medium hover:bg-sage-700 transition-colors"
            >
              Start Your Journey
            </Link>
          </div>
        </div>
      </MotionSection>
    </>
  );
}

