import Image from "next/image";

export default function Hero() {
  const heroImages = [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format",
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
            Streamline Your
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Project Management
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 sm:text-xl">
            TaskFlow helps teams collaborate seamlessly, track progress in real-time, and deliver projects on time. 
            Experience the future of project management.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#pricing"
              className="rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue-600/50 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Get Started Free
            </a>
            <a
              href="#features"
              className="text-base font-semibold leading-6 text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="mt-16 flow-root sm:mt-24">
          <div className="mx-auto max-w-5xl">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-900/40 via-blue-900/30 to-purple-900/40 dark:from-indigo-950/60 dark:via-blue-950/50 dark:to-purple-950/60 p-6 sm:p-8 lg:p-10 ring-1 ring-white/10 dark:ring-white/5 shadow-2xl backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
                {heroImages.map((imageUrl, index) => (
                  <div
                    key={index}
                    className="group relative rounded-2xl bg-gradient-to-br from-gray-800/60 via-gray-800/50 to-gray-900/60 dark:from-gray-800/40 dark:via-gray-800/30 dark:to-gray-900/40 p-4 sm:p-5 lg:p-6 ring-1 ring-white/10 dark:ring-white/5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden"
                  >
                    <Image
                      src={imageUrl}
                      alt={`TaskFlow feature ${index + 1}`}
                      width={400}
                      height={300}
                      className="h-24 sm:h-28 lg:h-32 w-full rounded-lg object-cover ring-1 ring-white/5"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

