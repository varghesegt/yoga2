# Yoga Wellness Website - Setup Guide

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd yoga-wellness-website
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### 3. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
yoga-wellness-website/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   └── contact/       # Contact form API endpoint
│   │   ├── about/             # About page
│   │   ├── classes/           # Classes page
│   │   ├── contact/           # Contact page
│   │   ├── schedule/          # Schedule page
│   │   ├── testimonials/      # Testimonials page
│   │   ├── privacy/           # Privacy policy page
│   │   ├── terms/             # Terms of service page
│   │   ├── layout.tsx         # Root layout with fonts
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable components
│   │   ├── Navbar.tsx         # Navigation bar
│   │   ├── Footer.tsx         # Footer component
│   │   ├── MotionSection.tsx  # Animated section wrapper
│   │   ├── ClassCard.tsx      # Class card component
│   │   └── TestimonialCard.tsx # Testimonial card component
│   └── lib/                   # Utilities and config
│       └── seo-config.ts      # SEO configuration
├── package.json
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── next.config.ts             # Next.js configuration
```

## 🎨 Design Features

### Color Palette
- **Sage Green**: Primary accent color (#5f7a5f)
- **Beige**: Soft, warm neutral (#f4f2ee)
- **Grey**: Text and borders (#4a4a4a)
- **Off-white**: Background (#fafaf9)

### Typography
- **Headings**: Playfair Display (serif, elegant)
- **Body**: Inter (clean, readable)

### Responsive Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1280px

## 📄 Pages

### Home Page (/)
- Hero section with CTA
- About teaser
- Class types preview
- Testimonials preview
- "How it works" section

### About Page (/about)
- Teacher's story
- Philosophy (nervous system friendly, gentle, sustainable)
- Credentials and training

### Classes Page (/classes)
- Grid of class offerings:
  - 1:1 Private Sessions
  - Small Group Classes
  - Corporate Yoga
  - Therapeutic / Restorative
  - Short Resets
  - Workshops & Series

### Schedule Page (/schedule)
- Weekly schedule with times
- Online/In-person indicators
- IST timezone information
- Request custom time slot

### Testimonials Page (/testimonials)
- Grid of student testimonials
- Ratings and locations

### Contact Page (/contact)
- Contact form with validation
- Fields: name, email, preferred mode, preferred time, message
- Uses react-hook-form and zod for validation

## 🔧 Customization

### Update SEO Information
Edit `src/lib/seo-config.ts`:
```typescript
export const siteConfig = {
  name: "Your Yoga Studio Name",
  url: "https://yourwebsite.com",
  description: "Your description",
  creator: "Your Name",
};
```

### Update Contact Form
The contact form currently logs to console. To send emails:
1. Install an email service (e.g., Resend, SendGrid)
2. Update `src/app/api/contact/route.ts` with your email service
3. Add environment variables for API keys

### Update Content
- Edit page content in `src/app/**/page.tsx` files
- Update testimonials in `src/app/testimonials/page.tsx`
- Modify class offerings in `src/app/classes/page.tsx`
- Update schedule in `src/app/schedule/page.tsx`

### Customize Colors
Edit `tailwind.config.ts` to change the color palette.

## 🎭 Animations

Framer Motion is used for:
- Section fade-in on scroll
- Navbar background transition on scroll
- Mobile menu slide animation
- Hero content entrance

Animations are subtle and performant, with durations around 0.4-0.6s.

## 📱 Responsive Design

The website is fully responsive and tested for:
- Small phones (320px+)
- Large phones (375px+)
- Tablets (768px+)
- Laptops (1024px+)
- Large desktops (1280px+)

## 🔒 Privacy & Terms

Placeholder pages are created at `/privacy` and `/terms`. Update these with your actual content.

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy automatically

### Other Platforms
The website can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Self-hosted with Node.js

## 📝 Notes

- All images are placeholders - replace with actual photos
- Contact form currently logs to console - integrate with email service for production
- Update privacy policy and terms of service with actual content
- Customize teacher name and details throughout the site
- Add actual photos for the teacher and classes

## 🛠️ Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **react-hook-form** - Form handling
- **zod** - Schema validation
- **next-seo** - SEO optimization

## 📞 Support

For questions or issues, please refer to the Next.js documentation or create an issue in your repository.

