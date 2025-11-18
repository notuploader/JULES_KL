const Certifications = () => {
  return (
    <section className="mt-24 sm:mt-32">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
          Certified Quality, Unwavering Trust
        </h2>
        <p className="text-lg text-text-light/80 dark:text-text-dark/80 max-w-3xl mx-auto">
          We adhere to the highest standards of quality and transparency. Our certifications are a testament to our commitment to excellence.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex flex-col items-center text-center p-6 bg-secondary/40 dark:bg-text-dark/5 rounded-lg hover:shadow-lg transition-shadow">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
            <span className="material-symbols-outlined text-4xl text-primary">verified</span>
          </div>
          <h3 className="font-bold text-lg mb-1">ISO Certified</h3>
          <p className="text-sm text-text-light/70 dark:text-text-dark/70">
            Ensuring international standards for quality management.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-secondary/40 dark:bg-text-dark/5 rounded-lg hover:shadow-lg transition-shadow">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
            <span className="material-symbols-outlined text-4xl text-primary">local_police</span>
          </div>
          <h3 className="font-bold text-lg mb-1">FSSAI Compliant</h3>
          <p className="text-sm text-text-light/70 dark:text-text-dark/70">
            Adhering to food safety and standards regulations.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-secondary/40 dark:bg-text-dark/5 rounded-lg hover:shadow-lg transition-shadow">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
            <span className="material-symbols-outlined text-4xl text-primary">shield_lock</span>
          </div>
          <h3 className="font-bold text-lg mb-1">TrustSEAL Verified</h3>
          <p className="text-sm text-text-light/70 dark:text-text-dark/70">
            Verified for business authenticity and reliability.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-secondary/40 dark:bg-text-dark/5 rounded-lg hover:shadow-lg transition-shadow">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
            <span className="material-symbols-outlined text-4xl text-primary">receipt_long</span>
          </div>
          <h3 className="font-bold text-lg mb-1">GST Registered</h3>
          <p className="text-sm text-text-light/70 dark:text-text-dark/70">
            Fully compliant with national tax regulations for clear B2B transactions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
