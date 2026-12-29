"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, UtensilsCrossed } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { toQuery } from "@/lib/api";
import PackageCard from "@/components/common/PackageCard";
import { CardGridSkeleton } from "@/components/common/Skeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";

const PAGE_SIZE = 9;

// Search, filter, sort and pagination all happen on the backend (MongoDB query).
export default function PackagesBrowser() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [debouncedPrice, setDebouncedPrice] = useState({ min: "", max: "" });
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const categories = useApi("/categories");

  // Wait until the user stops typing before calling the API.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedPrice({ min: minPrice, max: maxPrice }), 500);
    return () => clearTimeout(timer);
  }, [minPrice, maxPrice]);

  // Any filter change goes back to page 1.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, debouncedPrice, sort]);

  const query = toQuery({
    search: debouncedSearch,
    category,
    minPrice: debouncedPrice.min,
    maxPrice: debouncedPrice.max,
    sort,
    page,
    limit: PAGE_SIZE,
  });
  const { data, loading, error, reload } = useApi(`/packages${query}`);

  const hasFilters = search || category || minPrice || maxPrice || sort !== "newest";
  function clearFilters() {
    setSearch("");
    setDebouncedSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setDebouncedPrice({ min: "", max: "" });
    setSort("newest");
    setPage(1);
  }

  return (
    <div>
      <div className="card grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_0.7fr_0.7fr_1fr_auto] lg:items-end">
        <div>
          <label className="label" htmlFor="pkg-search">Search by name</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input id="pkg-search" className="input pl-9" placeholder="e.g. Wedding feast" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="pkg-category">Category</label>
          <select id="pkg-category" className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {(categories.data || []).map((c) => <option key={c._id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="pkg-min">Min price</label>
          <input id="pkg-min" type="number" min="0" className="input" placeholder="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="pkg-max">Max price</label>
          <input id="pkg-max" type="number" min="0" className="input" placeholder="Any" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="pkg-sort">Sort by</label>
          <select id="pkg-sort" className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
        <button className="btn-outline" onClick={clearFilters} disabled={!hasFilters}>
          <X className="h-4 w-4" /> Clear
        </button>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-ink-soft" aria-live="polite">
        <SlidersHorizontal className="h-4 w-4" />
        {loading ? "Loading packages..." : <span><strong className="text-pine-900">{data?.pagination?.total ?? 0}</strong> package{data?.pagination?.total === 1 ? "" : "s"} available</span>}
      </div>

      <div className="mt-4">
        {loading ? (
          <CardGridSkeleton count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : data?.data?.length ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.data.map((pkg) => <PackageCard key={pkg._id} pkg={pkg} />)}
            </div>
            <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
          </>
        ) : (
          <EmptyState
            icon={UtensilsCrossed}
            title="No packages match your search"
            text="Try a different name, widen the price range or clear the filters."
            action={hasFilters && <button className="btn-primary" onClick={clearFilters}>Clear filters</button>}
          />
        )}
      </div>
    </div>
  );
}
