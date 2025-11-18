const WhyTrustUs = () => {
  return (
    <section className="mt-24 sm:mt-32">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
          Why Trust KL Herbal?
        </h2>
      </div>
      <div className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-10">
        <div className="flex items-start gap-4">
          <span className="material-symbols-outlined text-3xl text-accent mt-1">
            calendar_month
          </span>
          <div>
            <h3 className="text-lg font-bold">Over 25 Years in Business</h3>
            <p className="text-text-light/70 dark:text-text-dark/70">
              Our long-standing presence in the market is a testament to our quality, reliability, and the trust our partners place in us.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <span className="material-symbols-outlined text-3xl text-accent mt-1">
            factory
          </span>
          <div>
            <h3 className="text-lg font-bold">Transparent Manufacturing</h3>
            <p className="text-text-light/70 dark:text-text-dark/70">
              We believe in complete transparency. Our manufacturing address is proudly displayed: 123 Herbal Way, Wellness City, 456789
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <span className="material-symbols-outlined text-3xl text-accent mt-1">
            eco
          </span>
          <div>
            <h3 className="text-lg font-bold">Ethical & Sustainable Sourcing</h3>
            <p className="text-text-light/70 dark:text-text-dark/70">
              We partner with certified organic farms and local communities to source the purest ingredients while protecting our planet.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <span className="material-symbols-outlined text-3xl text-accent mt-1">
            science
          </span>
          <div>
            <h3 className="text-lg font-bold">In-House R&D Laboratory</h3>
            <p className="text-text-light/70 dark:text-text-dark/70">
              Our dedicated team of scientists and herbalists constantly innovates to ensure every product is safe, effective, and of the highest quality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTrustUs;
