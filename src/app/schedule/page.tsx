import { MotionSection } from "@/components/MotionSection";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "View our weekly class schedule. All times are in IST (Indian Standard Time). We work with international time zones for online sessions.",
};

const schedule = [
  {
    day: "Monday",
    sessions: [
      { time: "7:00 AM - 8:00 AM", type: "Online", availability: "Available" },
      { time: "6:00 PM - 7:00 PM", type: "In-person", availability: "Available" },
    ],
  },
  {
    day: "Tuesday",
    sessions: [
      { time: "7:00 AM - 8:00 AM", type: "Online", availability: "Available" },
      { time: "5:30 PM - 6:30 PM", type: "Online", availability: "Limited" },
    ],
  },
  {
    day: "Wednesday",
    sessions: [
      { time: "7:00 AM - 8:00 AM", type: "Online", availability: "Available" },
      { time: "6:00 PM - 7:00 PM", type: "In-person", availability: "Available" },
    ],
  },
  {
    day: "Thursday",
    sessions: [
      { time: "7:00 AM - 8:00 AM", type: "Online", availability: "Available" },
      { time: "5:30 PM - 6:30 PM", type: "Online", availability: "Limited" },
    ],
  },
  {
    day: "Friday",
    sessions: [
      { time: "7:00 AM - 8:00 AM", type: "Online", availability: "Available" },
    ],
  },
  {
    day: "Saturday",
    sessions: [
      { time: "9:00 AM - 10:00 AM", type: "In-person", availability: "Available" },
      { time: "4:00 PM - 5:00 PM", type: "Online", availability: "Available" },
    ],
  },
  {
    day: "Sunday",
    sessions: [
      { time: "9:00 AM - 10:00 AM", type: "Online", availability: "Available" },
    ],
  },
];

export default function Schedule() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <MotionSection className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-sage-800 mb-6">
              Class Schedule
            </h1>
            <p className="text-lg text-grey-600 leading-relaxed mb-4">
              All times are in IST (Indian Standard Time). We work with
              international clients and can accommodate different time zones for
              online sessions.
            </p>
            <p className="text-sm text-grey-500">
              Schedule is subject to change. Private sessions available by
              appointment.
            </p>
          </MotionSection>
        </div>
      </section>

      {/* Schedule */}
      <MotionSection className="section-padding bg-beige-50" delay={0.1}>
        <div className="section-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schedule.map((day) => (
              <div
                key={day.day}
                className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200"
              >
                <h3 className="text-xl font-serif font-medium text-sage-700 mb-4">
                  {day.day}
                </h3>
                <div className="space-y-3">
                  {day.sessions.length > 0 ? (
                    day.sessions.map((session, idx) => (
                      <div
                        key={idx}
                        className="border-l-2 border-sage-200 pl-4 py-2"
                      >
                        <p className="text-sm font-medium text-grey-900 mb-1">
                          {session.time}
                        </p>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              session.type === "Online"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {session.type}
                          </span>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              session.availability === "Available"
                                ? "bg-sage-100 text-sage-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            {session.availability}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-grey-500">No sessions scheduled</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Time Zone Info */}
      <MotionSection className="section-padding bg-white" delay={0.2}>
        <div className="section-max">
          <div className="max-w-3xl mx-auto bg-beige-50 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-serif font-medium text-sage-700 mb-4">
              International Time Zones
            </h2>
            <p className="text-grey-600 mb-4 leading-relaxed">
              I work with clients around the world. If you&apos;re in a
              different time zone, we can schedule sessions that work for both
              of us. Online sessions make it easy to connect regardless of
              location.
            </p>
            <p className="text-grey-600 leading-relaxed">
              During our discovery call, we&apos;ll discuss your preferred times
              and find a schedule that fits your lifestyle.
            </p>
          </div>
        </div>
      </MotionSection>

      {/* CTA */}
      <MotionSection className="section-padding bg-beige-50" delay={0.3}>
        <div className="section-max text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-sage-800 mb-4">
            Request a Slot
          </h2>
          <p className="text-grey-600 mb-8 max-w-2xl mx-auto">
            Don&apos;t see a time that works for you? Request a custom time slot
            or book a private session.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-sage-600 text-white rounded-full text-base font-medium hover:bg-sage-700 transition-colors"
          >
            Request a Time Slot
          </Link>
        </div>
      </MotionSection>
    </>
  );
}

