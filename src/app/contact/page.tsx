"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MotionSection } from "@/components/MotionSection";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  preferredMode: z.enum(["Online", "In-person", "Either"], {
    required_error: "Please select a preferred mode",
  }),
  preferredTime: z.string().min(1, "Please provide your preferred time"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "Thank you! Your message has been sent. I'll get back to you soon.",
        });
        reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Something went wrong. Please try again or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-sage-800 mb-6">
              Get in Touch
            </h1>
            <p className="text-lg text-grey-600 leading-relaxed">
              Ready to begin your yoga journey? Book a free discovery call or
              send me a message. I&apos;d love to hear from you.
            </p>
          </MotionSection>
        </div>
      </section>

      {/* Contact Form */}
      <MotionSection className="section-padding bg-beige-50" delay={0.1}>
        <div className="section-max">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-beige-200">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-grey-700 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register("name")}
                    className="w-full px-4 py-3 border border-beige-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500 outline-none transition-colors"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-grey-700 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register("email")}
                    className="w-full px-4 py-3 border border-beige-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500 outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Preferred Mode */}
                <div>
                  <label
                    htmlFor="preferredMode"
                    className="block text-sm font-medium text-grey-700 mb-2"
                  >
                    Preferred Mode *
                  </label>
                  <select
                    id="preferredMode"
                    {...register("preferredMode")}
                    className="w-full px-4 py-3 border border-beige-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500 outline-none transition-colors"
                  >
                    <option value="">Select an option</option>
                    <option value="Online">Online</option>
                    <option value="In-person">In-person</option>
                    <option value="Either">Either</option>
                  </select>
                  {errors.preferredMode && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.preferredMode.message}
                    </p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label
                    htmlFor="preferredTime"
                    className="block text-sm font-medium text-grey-700 mb-2"
                  >
                    Preferred Time Slot *
                  </label>
                  <input
                    type="text"
                    id="preferredTime"
                    {...register("preferredTime")}
                    className="w-full px-4 py-3 border border-beige-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500 outline-none transition-colors"
                    placeholder="e.g., Morning (7-9 AM), Evening (6-8 PM), or specific days"
                  />
                  {errors.preferredTime && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.preferredTime.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-grey-700 mb-2"
                  >
                    Message / Goals *
                  </label>
                  <textarea
                    id="message"
                    {...register("message")}
                    rows={6}
                    className="w-full px-4 py-3 border border-beige-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500 outline-none transition-colors resize-none"
                    placeholder="Tell me about your goals, experience with yoga, or any questions you have..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit Status */}
                {submitStatus.type && (
                  <div
                    className={`p-4 rounded-lg ${
                      submitStatus.type === "success"
                        ? "bg-green-50 text-green-800 border border-green-200"
                        : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                  >
                    <p className="text-sm">{submitStatus.message}</p>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 bg-sage-600 text-white rounded-full font-medium hover:bg-sage-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Additional Info */}
      <MotionSection className="section-padding bg-white" delay={0.2}>
        <div className="section-max">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-serif font-medium text-sage-800 mb-4">
              What Happens Next?
            </h2>
            <p className="text-grey-600 mb-6 leading-relaxed">
              After you send your message, I&apos;ll review your information and
              get back to you within 24-48 hours. We&apos;ll schedule a free
              discovery call to discuss your goals and see if we&apos;re a good
              fit.
            </p>
            <p className="text-grey-600 leading-relaxed">
              During the discovery call, we&apos;ll talk about your experience,
              goals, and how I can support you on your yoga journey. There&apos;s
              no pressure—just an honest conversation to see if my approach
              aligns with what you&apos;re looking for.
            </p>
          </div>
        </div>
      </MotionSection>
    </>
  );
}

