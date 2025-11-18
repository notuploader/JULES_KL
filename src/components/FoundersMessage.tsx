const FoundersMessage = () => {
  return (
    <section className="mt-24 sm:mt-32 p-8 sm:p-12 bg-secondary/40 dark:bg-text-dark/5 rounded-xl">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="flex-shrink-0">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-40 md:size-48 shadow-lg"
            style={{
              backgroundImage:
                'url("/images/founder-portrait.png")',
            }}
            data-alt="Professional portrait of the company founder, smiling warmly."
          ></div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-serif font-bold text-primary mb-3">
            A Message From Our Founder
          </h2>
          <blockquote className="italic text-lg text-text-light/90 dark:text-text-dark/90 border-l-4 border-accent pl-4">
            "Our promise has always been to deliver unparalleled purity and efficacy. We blend time-honored traditions with scientific precision to create herbal solutions that elevate your guest's experience. Our partners' trust is the cornerstone of our legacy."
          </blockquote>
          <p className="mt-4 font-serif text-xl">Founder's Signature</p>
          <p className="text-sm text-text-light/70 dark:text-text-dark/70">
            CEO & Founder, KL Herbal
          </p>
        </div>
      </div>
    </section>
  );
};

export default FoundersMessage;
