import Image from "next/image";

const Timeline = () => {
  return (
    <section>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <section className="mb-16 sm:mb-24 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Our Heritage of Purity and Innovation
          </h2>
          <p className="text-lg text-text-light/80 dark:text-text-dark/80 max-w-3xl mx-auto">
            Follow our journey from humble beginnings to a leader in herbal solutions, built on a foundation of quality and trust.
          </p>
        </section>
        <section className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-0.5 bg-secondary dark:bg-text-dark/20"></div>
          <div className="space-y-16">
            <div className="relative flex items-center">
              <div className="w-1/2 pr-8 flex justify-end">
                <div className="bg-background-light dark:bg-background-dark p-6 rounded-lg shadow-md border border-secondary dark:border-text-dark/20 w-full max-w-sm text-right">
                  <p className="text-accent text-lg font-bold">1998</p>
                  <h3 className="text-xl font-bold font-serif mt-1 mb-2">The Journey Begins</h3>
                  <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                    Founded with a vision to bring pure, effective herbal wellness to a wider audience, starting in a small, dedicated facility.
                  </p>
                </div>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-6 h-6 rounded-full bg-primary border-4 border-background-light dark:border-background-dark flex items-center justify-center"></div>
              </div>
              <div className="w-1/2 pl-8">
                <Image
                  src="/images/timeline-1.png"
                  alt="Vintage photo of the original small factory or workshop."
                  width={400}
                  height={225}
                  className="rounded-lg shadow-md object-cover aspect-video"
                />
              </div>
            </div>
            <div className="relative flex items-center">
              <div className="w-1/2 pr-8">
                <Image
                  src="/images/timeline-2.png"
                  alt="Close-up of a new herbal product line in elegant packaging."
                  width={400}
                  height={225}
                  className="rounded-lg shadow-md object-cover aspect-video"
                />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-6 h-6 rounded-full bg-primary border-4 border-background-light dark:border-background-dark flex items-center justify-center"></div>
              </div>
              <div className="w-1/2 pl-8 flex justify-start">
                <div className="bg-background-light dark:bg-background-dark p-6 rounded-lg shadow-md border border-secondary dark:border-text-dark/20 w-full max-w-sm">
                  <p className="text-accent text-lg font-bold">2005</p>
                  <h3 className="text-xl font-bold font-serif mt-1 mb-2">First Major Innovation</h3>
                  <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                    Launched our proprietary cold-extraction technique, preserving the potency of herbs and setting a new industry standard.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative flex items-center">
              <div className="w-1/2 pr-8 flex justify-end">
                <div className="bg-background-light dark:bg-background-dark p-6 rounded-lg shadow-md border border-secondary dark:border-text-dark/20 w-full max-w-sm text-right">
                  <p className="text-accent text-lg font-bold">2015</p>
                  <h3 className="text-xl font-bold font-serif mt-1 mb-2">State-of-the-Art Expansion</h3>
                  <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                    Opened our new GMP-certified manufacturing facility, integrating advanced technology with our traditional values.
                  </p>
                </div>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-6 h-6 rounded-full bg-primary border-4 border-background-light dark:border-background-dark flex items-center justify-center"></div>
              </div>
              <div className="w-1/2 pl-8">
                <Image
                  src="/images/timeline-3.png"
                  alt="Photograph of the modern, clean manufacturing facility exterior."
                  width={400}
                  height={225}
                  className="rounded-lg shadow-md object-cover aspect-video"
                />
              </div>
            </div>
            <div className="relative flex items-center">
              <div className="w-1/2 pr-8">
                <Image
                  src="/images/timeline-4.png"
                  alt="Team of researchers collaborating in a modern lab setting."
                  width={400}
                  height={225}
                  className="rounded-lg shadow-md object-cover aspect-video"
                />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-6 h-6 rounded-full bg-primary border-4 border-background-light dark:border-background-dark flex items-center justify-center"></div>
              </div>
              <div className="w-1/2 pl-8 flex justify-start">
                <div className="bg-background-light dark:bg-background-dark p-6 rounded-lg shadow-md border border-secondary dark:border-text-dark/20 w-full max-w-sm">
                  <p className="text-accent text-lg font-bold">Today</p>
                  <h3 className="text-xl font-bold font-serif mt-1 mb-2">Commitment to the Future</h3>
                  <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                    Continuously investing in R&D and sustainable practices to innovate for our partners and a healthier planet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default Timeline;
