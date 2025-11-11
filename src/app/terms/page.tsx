import { MotionSection } from "@/components/MotionSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for Mindful Yoga website.",
};

export default function Terms() {
  return (
    <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <MotionSection className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-serif font-medium text-sage-800 mb-6">
            Terms of Service
          </h1>
          <div className="prose prose-sage max-w-none text-grey-600 leading-relaxed space-y-4">
            <p>
              This is a placeholder terms of service. Please update this with
              your actual terms of service content.
            </p>
            <p>
              By using this website and booking classes, you agree to these
              terms of service.
            </p>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}

