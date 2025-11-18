const Hero = () => {
  return (
    <div className="relative">
      <div
        className="flex min-h-[60vh] max-h-[720px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center p-4 text-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("/images/hero-background.png")',
        }}
        data-alt="A modern, clean laboratory with herbal ingredients and scientific equipment."
      >
        <div className="flex flex-col gap-4 max-w-3xl">
          <h1 className="text-white text-4xl md:text-6xl font-serif font-bold leading-tight">
            Pioneering Herbal Excellence Since 1998
          </h1>
          <h2 className="text-gray-200 text-base md:text-lg font-normal leading-normal max-w-2xl mx-auto">
            Blending ancient herbal wisdom with modern science for our B2B partners in the hotel and wellness industry. We are dedicated to purity, efficacy, and partnership.
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Hero;
