import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-beige-50 border-t border-beige-200 mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-serif font-medium text-sage-700 mb-4">
              Mindful Yoga
            </h3>
            <p className="text-grey-600 text-sm">
              A calm, sustainable yoga practice designed for your nervous system.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-grey-900 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-grey-600">
              <li>
                <Link
                  href="/about"
                  className="hover:text-sage-600 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/classes"
                  className="hover:text-sage-600 transition-colors"
                >
                  Classes
                </Link>
              </li>
              <li>
                <Link
                  href="/schedule"
                  className="hover:text-sage-600 transition-colors"
                >
                  Schedule
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="hover:text-sage-600 transition-colors"
                >
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-grey-900 mb-4">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-grey-600">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-sage-600 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-sage-600 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-sage-600 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-beige-200 pt-8 text-center text-sm text-grey-500">
          <p>
            © {currentYear} Mindful Yoga. All rights reserved. Made with care.
          </p>
        </div>
      </div>
    </footer>
  );
}

