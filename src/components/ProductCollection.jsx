import { useEffect, useMemo, useState } from "react";

const PAGE_SIZE = 10;

const SORTS = {
  featured: { label: "Featured", fn: null },
  "price-asc": { label: "Price: Low to High", fn: (a, b) => a.price - b.price },
  "price-desc": { label: "Price: High to Low", fn: (a, b) => b.price - a.price },
  rating: { label: "Top rated", fn: (a, b) => b.rating - a.rating },
};

 function ProductCollection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=0")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "all" || p.category === category)
    );
    const sorter = SORTS[sort].fn;
    if (sorter) list = [...list].sort(sorter);
    return list;
  }, [products, search, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  // reset to page 1 whenever filters change
  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      {/* Heading */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-700">
            Find your next favorite
          </p>
          <h2 className="mt-2 font-serif text-5xl font-semibold text-stone-900">
            Explore products.
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            A little inspiration for your everyday.
          </p>
        </div>
        <span className="text-xs text-stone-500">{filtered.length} items</span>
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-3 rounded-xl bg-white p-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">
            ⌕
          </span>
          <input
            type="text"
            value={search}
            onChange={handleChange(setSearch)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-stone-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-stone-400"
          />
        </div>

        <select
          value={category}
          onChange={handleChange(setCategory)}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm capitalize outline-none md:w-48"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c.replace("-", " ")}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={handleChange(setSort)}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm outline-none md:w-48"
        >
          {Object.entries(SORTS).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Grid */}
      <div className="mt-6">
        {loading ? (
          <p className="py-20 text-center text-sm text-stone-500">Loading...</p>
        ) : visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-sm text-stone-500">
            No products found.
          </p>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-between text-xs text-stone-500">
        <span>
          Showing {filtered.length === 0 ? 0 : start + 1}
          {Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length}{" "}
          products
        </span>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
            className="disabled:opacity-40"
          >
            ← Previous
          </button>
          <span className="font-semibold text-stone-900">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages}
            className="font-semibold text-stone-900 disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const inStock = product.stock > 0;

  return (
    <article className="rounded-xl bg-white p-2 shadow-sm transition hover:shadow-md">
      <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-lg bg-stone-100">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="px-1 pb-2 pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-700">
          {product.category.replace("-", " ")}
        </p>
        <h3 className="mt-1 truncate text-sm text-stone-900">{product.title}</h3>
        <p className="mt-1 text-[11px] text-stone-500">
          ★ {product.rating.toFixed(1)} · {inStock ? "In stock" : "Out of stock"}
        </p>
        <p className="mt-1 text-base font-bold text-stone-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </article>
  );
}

export default ProductCollection;