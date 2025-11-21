function Partners() {
  const partners: string[] = [];

  return (
    <section className="py-16 border-t border-gray-800 bg-[#1a1a1a]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="partner-logo text-white/60 font-medium text-base tracking-wide hover:text-white transition-all duration-300"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Partners;
