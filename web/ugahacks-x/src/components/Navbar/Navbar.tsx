
const Navbar = () => {
  return (
    <header
      className="sticky top-0 px-4 md:px-6 lg:px-8 h-16 flex items-center text-white z-50"
      style={{ fontFamily: "'Distortion Dos Analogue', sans-serif" }}
    >
      <a className="flex items-center justify-center" href="#">
        <img src="/byte_uhx.png" alt="Logo" className="h-12 md:h-14 lg:h-16" />
      </a>
      <nav className="ml-4 md:ml-6 lg:ml-10 flex gap-4 sm:gap-6 md:gap-8 tracking-wider font-bold uppercase">
        <a
          className="text-xs md:text-sm lg:text-base hover:text-pink-500 transition-colors duration-300"
          href="#about"
        >
          About
        </a>
        <a
          className="text-xs md:text-sm lg:text-base hover:text-pink-500 transition-colors duration-300"
          href="#faq"
        >
          FAQ
        </a>
        <a
          className="text-xs md:text-sm lg:text-base hover:text-pink-500 transition-colors duration-300"
          href="#team"
        >
          Our Team
        </a>
        <a
          className="text-xs md:text-sm lg:text-base hover:text-pink-500 transition-colors duration-300"
          href="#sponsors"
        >
          Sponsors
        </a>
      </nav>

      <nav className="ml-auto flex gap-2 hidden sm:flex md:gap-3 lg:gap-4">
        <a
          href="https://www.facebook.com/ugahacks"
          aria-label="Facebook"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:animate-spin"
        >
          <img
            src="/social_logos/fb_logo.png"
            alt="Facebook"
            className="h-8 md:h-9 lg:h-10 px-1"
          />
        </a>
        <a
          href="https://github.com/ugahacks"
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:animate-spin"
        >
          <img src="/social_logos/gh_logo.png" alt="GitHub" className="h-8 md:h-9 lg:h-10 px-1" />
        </a>
        <a
          href="https://twitter.com/ugahacks"
          aria-label="Twitter"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:animate-spin"
        >
          <img src="/social_logos/x_logo.png" alt="Twitter" className="h-8 md:h-9 lg:h-10 px-1" />
        </a>
        <a
          href="https://instagram.com/ugahacks"
          aria-label="Instagram"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:animate-spin"
        >
          <img
            src="/social_logos/ig_logo.png"
            alt="Instagram"
            className="h-8 md:h-9 lg:h-10 px-1"
          />
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
