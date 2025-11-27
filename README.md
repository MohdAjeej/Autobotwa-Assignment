# TaskFlow Landing Page

A modern, responsive landing page built with Next.js and Tailwind CSS, designed with Vercel v0 principles.

## Features

- **Hero Section**: Eye-catching hero with heading, subtext, and CTA button
- **Features Section**: Three key features with icons and descriptions
- **Testimonials**: Social proof from satisfied customers
- **Pricing Section**: Three-tier pricing plans
- **Footer**: Comprehensive footer with links and social media

## Tech Stack

- **Next.js 14**: React framework for production
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe development
- **Vercel v0 Design Principles**: Modern, clean UI following v0's design patterns

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main landing page
├── components/
│   ├── Hero.tsx         # Hero section
│   ├── Features.tsx     # Features section
│   ├── Testimonials.tsx # Testimonials section
│   ├── Pricing.tsx      # Pricing section
│   └── Footer.tsx       # Footer section
└── package.json
```

## Build for Production

```bash
npm run build
npm start
```

## Deploy

The easiest way to deploy this Next.js app is to use [Vercel](https://vercel.com).

## License

MIT

