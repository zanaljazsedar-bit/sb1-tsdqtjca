function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-800 shadow-lg shadow-black/50">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-8 py-4 md:py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
          <div className="text-white text-sm md:text-base lg:text-lg tracking-wide font-semibold">
            W.C.A.D SEDAUTOMATION
          </div>

          <div className="text-gray-400 text-xs md:text-sm tracking-wider font-normal text-center">
            Spletne Strani & Avtomatizacija
          </div>

          <div className="text-white text-sm md:text-base lg:text-lg tracking-wide font-semibold">
            AUTOMATION LAB
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
