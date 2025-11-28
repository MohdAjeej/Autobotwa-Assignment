import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      body: "TaskFlow has completely transformed how our team works. We've cut project delivery time by 40% and improved team collaboration significantly.",
      author: {
        name: "Sarah Chen",
        handle: "sarahchen",
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face&auto=format",
        role: "Product Manager at TechCorp",
      },
    },
    {
      body: "The analytics dashboard gives us insights we never had before. We can now predict bottlenecks and adjust our workflow proactively.",
      author: {
        name: "Michael Rodriguez",
        handle: "mrodriguez",
        imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face&auto=format",
        role: "Engineering Lead at StartupXYZ",
      },
    },
    {
      body: "Best project management tool we've used. The real-time collaboration features are game-changing, and the interface is intuitive.",
      author: {
        name: "Emily Johnson",
        handle: "emilyj",
        imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face&auto=format",
        role: "CEO at DesignStudio",
      },
    },
  ];

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-blue-600 dark:text-blue-400">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Loved by teams worldwide
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, testimonialIdx) => (
              <figure
                key={testimonialIdx}
                className="rounded-2xl bg-white dark:bg-gray-800 p-8 shadow-lg ring-1 ring-gray-900/5 dark:ring-white/10 transition-all hover:shadow-xl"
              >
                <blockquote className="text-gray-900 dark:text-white">
                  <p className="text-base leading-7">&quot;{testimonial.body}&quot;</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-x-4">
                  <Image
                    className="h-12 w-12 rounded-full bg-gray-50 dark:bg-gray-700 object-cover"
                    src={testimonial.author.imageUrl}
                    alt={testimonial.author.name}
                    width={48}
                    height={48}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 dark:text-white truncate">{testimonial.author.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 truncate">@{testimonial.author.handle}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-500 truncate">{testimonial.author.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

