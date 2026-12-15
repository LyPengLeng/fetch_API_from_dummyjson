 function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-6 py-6 text-center md:flex-row md:justify-between md:text-left">
        {/* ឆ្វេង: Logo */}
        <a href="/" className="text-lg font-bold tracking-tight text-stone-900">
          shopline.
        </a>

        {/* កណ្ដាល: ពិពណ៌នា */}
        <p className="text-xs text-stone-500">
          A frontend learning project powered by DummyJSON.
        </p>

        {/* ស្ដាំ: Copyright */}
        <p className="text-xs uppercase tracking-wider text-stone-500">
          © 2026 Shopline — Demo Store
        </p>
      </div>
    </footer>
  );
}

export default Footer;