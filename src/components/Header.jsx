 function Header({ cartCount = 0, onCartClick }) {
  return (
    <header className="border-b border-sage-100 bg-cream">
      <div className="mx-auto grid h-82px max-w-1440px grid-cols-[1fr_auto_1fr] items-center px-6 md:px-85px">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 justify-self-start">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-forest font-serif text-xl text-cream">
            s.
          </span>
          <span className="text-xl font-semibold tracking-tight">
            shopline<span className="ml-2 text-clay">.</span>
          </span>
        </a>

        {/* Nav + tagline (centered) */}
        <nav className="hidden items-center gap-6 md:flex">
          <a href="#products" className="text-sm font-semibold text-forest">
            Shop
          </a>
          <span className="text-xs text-ink/50">Thoughtful finds for everyday life</span>
        </nav>
        <span className="md:hidden" />

        {/* Cart */}
        <button
          type="button"
          onClick={onCartClick}
          aria-label={`Cart, ${cartCount} items`}
          className="flex items-center gap-3 justify-self-end rounded-full border border-sage-100 bg-white py-2.5 pl-5 pr-4 text-xs font-medium hover:border-forest focus-visible:outline-2 focus-visible:outline-forest"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 text-ink/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <rect x="2" y="5" width="12" height="8" rx="1.5" />
            <path d="M5.5 5V4a2.5 2.5 0 0 1 5 0v1" />
          </svg>
          Cart
          <span className="grid h-5 w-5 place-items-center rounded-full bg-forest text-[10px] font-semibold text-cream">
            {cartCount > 0 ? cartCount : ""}
          </span>
        </button>
      </div>
    </header>
  );
}

export default Header;

