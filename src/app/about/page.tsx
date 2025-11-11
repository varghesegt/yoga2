import { MotionSection } from "@/components/MotionSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about my journey with yoga, my teaching philosophy, and how I create a nervous system-friendly practice for all students.",
};

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-sage-800 mb-6">
              About My Practice
            </h1>
            <p className="text-lg text-grey-600 leading-relaxed">
              A journey toward sustainable, gentle, and accessible yoga for
              everyone.
            </p>
          </MotionSection>
        </div>
      </section>

      {/* Story */}
      <MotionSection className="section-padding bg-beige-50" delay={0.1}>
        <div className="section-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-2xl bg-beige-100 flex items-center justify-center">
                <span className="text-grey-400 text-sm">Photo placeholder</span>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-6">
                My Story
              </h2>
              <div className="space-y-4 text-grey-600 leading-relaxed">
                <p>
                  My relationship with yoga began over a decade ago, but it
                  wasn&apos;t until I experienced my own struggles with stress,
                  injury, and burnout that I truly understood what yoga could
                  be. I was drawn to practices that promised transformation
                  through intensity, but I found that pushing harder wasn&apos;t
                  the answer.
                </p>
                <p>
                  It was through exploring nervous system regulation, therapeutic
                  yoga, and gentle movement that I discovered a more sustainable
                  path. I learned that yoga doesn&apos;t have to be about
                  pushing past limits—it can be about creating space, finding
                  ease, and supporting your body&apos;s natural capacity for
                  healing.
                </p>
                <p>
                  Today, I bring this understanding to every class. My goal is
                  to help you find a practice that feels good, supports your
                  well-being, and becomes a sustainable part of your life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Philosophy */}
      <MotionSection className="section-padding bg-white" delay={0.2}>
        <div className="section-max">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-6 text-center">
              My Philosophy
            </h2>
            <div className="space-y-6 text-grey-600 leading-relaxed">
              <div className="bg-beige-50 rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl font-serif font-medium text-sage-700 mb-3">
                  Nervous System Friendly
                </h3>
                <p>
                  Every practice is designed with your nervous system in mind.
                  We work to down-regulate stress, create safety in the body,
                  and support your natural capacity for rest and recovery. This
                  approach is especially important for those managing anxiety,
                  trauma, or chronic stress.
                </p>
              </div>
              <div className="bg-beige-50 rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl font-serif font-medium text-sage-700 mb-3">
                  Gentle & Accessible
                </h3>
                <p>
                  There&apos;s no need to push, strain, or force your body into
                  shapes. My practice is gentle, accessible, and adaptable to
                  your current abilities. We honor where you are today and move
                  from a place of curiosity and kindness.
                </p>
              </div>
              <div className="bg-beige-50 rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl font-serif font-medium text-sage-700 mb-3">
                  Sustainable Practice
                </h3>
                <p>
                  The best yoga practice is one you can maintain long-term. I
                  focus on creating routines that fit into your life, support
                  your goals, and feel sustainable. This isn&apos;t about
                  perfection—it&apos;s about consistency, self-compassion, and
                  gradual progress.
                </p>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Credentials */}
      <MotionSection className="section-padding bg-beige-50" delay={0.3}>
        <div className="section-max">
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-8 text-center">
            Training & Experience
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200">
              <h3 className="text-lg font-serif font-medium text-sage-700 mb-2">
                Yoga Teacher Training
              </h3>
              <p className="text-sm text-grey-600">
                200-hour certified yoga teacher with specialization in gentle
                and therapeutic yoga.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200">
              <h3 className="text-lg font-serif font-medium text-sage-700 mb-2">
                Nervous System Regulation
              </h3>
              <p className="text-sm text-grey-600">
                Continued education in polyvagal theory, trauma-informed
                teaching, and nervous system regulation.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200">
              <h3 className="text-lg font-serif font-medium text-sage-700 mb-2">
                Therapeutic Yoga
              </h3>
              <p className="text-sm text-grey-600">
                Training in therapeutic yoga for injury recovery, chronic pain
                management, and stress reduction.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200">
              <h3 className="text-lg font-serif font-medium text-sage-700 mb-2">
                Teaching Experience
              </h3>
              <p className="text-sm text-grey-600">
                5+ years of teaching experience with students of all levels,
                ages, and backgrounds.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200">
              <h3 className="text-lg font-serif font-medium text-sage-700 mb-2">
                Private Sessions
              </h3>
              <p className="text-sm text-grey-600">
                Specialized in one-on-one and small group sessions for
                personalized guidance.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200">
              <h3 className="text-lg font-serif font-medium text-sage-700 mb-2">
                Ongoing Learning
              </h3>
              <p className="text-sm text-grey-600">
                Committed to continuous learning and staying updated with latest
                research in yoga therapy and movement science.
              </p>
            </div>
          </div>
        </div>
      </MotionSection>
    </>
  );
}

