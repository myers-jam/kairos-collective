const packages = [
  {
    name: 'Essential Collection',
    price: '$1,500',
    description:
      'A thoughtfully crafted wedding film that captures the meaningful moments, emotions, and atmosphere of your wedding day.',
    features: [
      '1 Videographer',
      'Up to 8 hours of wedding day coverage',
      'Professional audio for vows and speeches',
      '5 minute cinematic highlight film',
      'Social media teaser reel',
      'Online delivery',
    ],
    featured: false,
  },
  {
    name: 'Signature Collection',
    price: '$2,500',
    description:
      'A complete cinematic experience with expanded coverage and multiple perspectives to tell your wedding story.',
    features: [
      '2 Videographers',
      'Full wedding day coverage',
      'Professional audio coverage',
      'Drone footage (weather & location permitting)',
      '7 minute cinematic highlight film',
      'Multiple camera angles for ceremony & reception',
      'Social media teaser reel',
      'Online delivery',
    ],
    featured: true,
  },
  {
    name: 'Legacy Collection',
    price: '$3,500',
    description:
      'Our most comprehensive collection, preserving your wedding day through a cinematic film and complete recordings of your most meaningful moments.',
    features: [
      '2 Videographers',
      'Full wedding day coverage',
      'Professional audio coverage',
      'Drone footage (weather & location permitting)',
      '10 minute cinematic wedding film',
      'Multiple camera angles for ceremony & reception',
      'Full ceremony film',
      'Full speeches and toasts film',
      'Social media teaser reel',
      'Priority editing and delivery',
      'Online delivery',
    ],
    featured: false,
  },
]

function PricingSection() {
  return (
    <section id="pricing" className="px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Standard Collections */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-500">
            Wedding Film Collections
          </p>

          <h2 className="mt-5 font-serif text-4xl tracking-[-0.04em] text-neutral-950 sm:text-5xl">
            Your story, beautifully preserved.
          </h2>

          <p className="mt-5 text-base leading-8 text-neutral-600 sm:text-lg">
            Thoughtfully crafted wedding films that preserve the emotion,
            atmosphere, and meaningful moments of your wedding day. Explore our
            collections to find the experience that feels right for you.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <article
              key={pkg.name}
              className={`group flex h-full flex-col justify-between rounded-[2rem] p-8 transition duration-500 ${
                pkg.featured
                  ? 'bg-neutral-950 text-white shadow-[0_30px_90px_rgba(15,15,15,0.18)] ring-1 ring-white/10 lg:-translate-y-3'
                  : 'bg-white text-neutral-900 shadow-[0_25px_70px_rgba(15,15,15,0.06)] hover:-translate-y-1 hover:shadow-[0_35px_90px_rgba(15,15,15,0.1)]'
              }`}
            >
              <div>
                <div
                  className={
                    pkg.featured ? 'mb-4' : 'hidden lg:mb-4 lg:block lg:h-7'
                  }
                >
                  {pkg.featured && (
                    <span className="inline-flex h-7 items-center rounded-full border border-[#d4af67]/25 bg-[#d4af67]/10 px-3 text-[0.65rem] uppercase tracking-[0.2em] text-[#e4c781]">
                      Recommended
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-3xl tracking-[-0.04em]">
                  {pkg.name}
                </h3>
                <p className="mt-6 text-[0.65rem] uppercase tracking-[0.25em] opacity-75">
                  Starting at
                </p>
                <p className="mt-2 font-serif text-5xl tracking-[-0.05em]">
                  {pkg.price}
                </p>

                <p
                  className={`mt-6 max-w-sm text-sm leading-7 ${
                    pkg.featured ? 'text-white/70' : 'text-neutral-600'
                  }`}
                >
                  {pkg.description}
                </p>

                <h4 className="mt-8 border-t border-current/15 pt-8 text-[0.65rem] uppercase tracking-[0.24em] opacity-75">
                  What’s included
                </h4>
                <ul
                  className={`mt-5 space-y-4 text-sm leading-7 ${
                    pkg.featured ? 'text-white/85' : 'text-neutral-700'
                  }`}
                >
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          pkg.featured ? 'bg-[#d4af67]' : 'bg-neutral-400'
                        }`}
                      />

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-2">
                <a
                  href="#inquire"
                  className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition duration-300 ${
                    pkg.featured
                      ? 'bg-white text-neutral-950 hover:bg-neutral-200'
                      : 'border border-neutral-300 bg-transparent text-neutral-900 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white'
                  }`}
                >
                  Inquire Now
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingSection
