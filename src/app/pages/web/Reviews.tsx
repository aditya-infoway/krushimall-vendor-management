import { useState, useEffect } from "react";
import apiHelper from "@/utils/apiHelper";
import { MagnifyingGlassIcon, FunnelIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { Listbox } from "@/components/shared/form/StyledListbox";

type Review = {
  id: number;
  userName: string;
  productType: "TRACTOR" | "PRODUCT";
  productId: number;
  productName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

const entriesOptions = [10, 20, 30, 50, 100].map((n) => ({
  id: n,
  name: String(n),
}));

const typeFilterOptions = [
  { id: "All", name: "All Types" },
  { id: "TRACTOR", name: "Tractor" },
  { id: "PRODUCT", name: "Product" },
];

const ratingFilterOptions = [
  { id: "All", name: "All Ratings" },
  ...[5, 4, 3, 2, 1].map((n) => ({ id: String(n), name: `${n} Star` })),
];

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <StarIcon
        key={s}
        className={`size-4 ${
          s <= rating ? "text-yellow-400" : "dark:text-dark-500 text-gray-300"
        }`}
      />
    ))}
  </div>
);

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [search, setSearch] = useState("");
  const [showFilterBar, setShowFilterBar] = useState(false);
  const [typeFilter, setTypeFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    const getReviews = async () => {
      try {
        const res = await apiHelper.get("/vendoradmin/reviews?limit=100");
        setReviews(res.reviews ?? []);
      } catch (error) {
        console.log("API Error:", error);
      }
    };
    getReviews();
  }, []);

  const q = search.trim().toLowerCase();
  const filtered = reviews.filter((r) => {
    const matchesSearch =
      !q ||
      r.userName.toLowerCase().includes(q) ||
      r.productName.toLowerCase().includes(q) ||
      r.comment.toLowerCase().includes(q);
    const matchesType = typeFilter === "All" || r.productType === typeFilter;
    const matchesRating =
      ratingFilter === "All" || String(r.rating) === ratingFilter;
    return matchesSearch && matchesType && matchesRating;
  });

  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Customer Reviews
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            Reviews submitted by customers on the website
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowFilterBar(!showFilterBar)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
            showFilterBar
              ? "bg-primary-50 border-primary-200 text-primary-600 dark:bg-dark-600 dark:border-dark-500 dark:text-white"
              : "dark:bg-dark-800 dark:border-dark-500 dark:text-dark-200 border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
          }`}
        >
          <FunnelIcon className="size-4.5" />
          <span className="hidden sm:inline">Filter</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative w-full max-w-md">
        <MagnifyingGlassIcon className="absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search user, product, comment..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="dark:border-dark-500 dark:bg-dark-800 w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm outline-none"
        />
      </div>

      {/* Filter Bar */}
      {showFilterBar && (
        <div className="dark:bg-dark-700 dark:border-dark-500 rounded-xl border border-gray-200 bg-white p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <span className="dark:text-dark-200 text-sm font-medium text-gray-700">
                Type
              </span>
              <Listbox
                data={typeFilterOptions}
                value={
                  typeFilterOptions.find((o) => o.id === typeFilter) ||
                  typeFilterOptions[0]
                }
                onChange={(opt: any) => {
                  setTypeFilter(opt.id);
                  setCurrentPage(1);
                }}
                displayField="name"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="dark:text-dark-200 text-sm font-medium text-gray-700">
                Rating
              </span>
              <Listbox
                data={ratingFilterOptions}
                value={
                  ratingFilterOptions.find((o) => o.id === ratingFilter) ||
                  ratingFilterOptions[0]
                }
                onChange={(opt: any) => {
                  setRatingFilter(opt.id);
                  setCurrentPage(1);
                }}
                displayField="name"
              />
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table
            hoverable
            className="w-full min-w-250 text-left [&_.table-th]:font-semibold"
          >
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                {[
                  "S.No",
                  "Date",
                  "User",
                  "Type",
                  "Product",
                  "Rating",
                  "Comment",
                ].map((h) => (
                  <Th
                    key={h}
                    className="py-3.5 text-xs font-semibold tracking-wider whitespace-nowrap text-gray-500 uppercase dark:text-gray-400"
                  >
                    {h}
                  </Th>
                ))}
              </Tr>
            </THead>

            <TBody className="dark:divide-dark-700 divide-y divide-gray-200">
              {currentItems.map((item, index) => (
                <Tr
                  key={item.id}
                  className="dark:hover:bg-dark-700/40 transition-colors hover:bg-gray-50/30"
                >
                  <Td className="py-4 font-medium text-gray-500">
                    {indexOfFirst + index + 1}
                  </Td>
                  <Td className="dark:text-dark-200 py-4 whitespace-nowrap text-gray-600">
                    {new Date(item.createdAt).toLocaleDateString("en-GB")}
                  </Td>
                  <Td className="py-4 font-medium whitespace-nowrap text-gray-900 dark:text-gray-200">
                    {item.userName}
                  </Td>
                  <Td className="py-4">
                    <span className="bg-primary-50 text-primary-600 dark:bg-primary-950/40 dark:text-primary-400 rounded-full px-2.5 py-1 text-xs font-semibold capitalize">
                      {item.productType.toLowerCase()}
                    </span>
                  </Td>
                  <Td className="dark:text-dark-200 max-w-56 truncate py-4 text-gray-600">
                    {item.productName}
                  </Td>
                  <Td className="py-4">
                    <Stars rating={item.rating} />
                  </Td>
                  <Td className="dark:text-dark-200 max-w-80 py-4 text-gray-600">
                    <p className="line-clamp-2" title={item.comment}>
                      {item.comment}
                    </p>
                  </Td>
                </Tr>
              ))}

              {currentItems.length === 0 && (
                <Tr>
                  <Td
                    colSpan={7}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    No reviews found
                  </Td>
                </Tr>
              )}
            </TBody>
          </Table>
        </div>

        {/* Pagination */}
        {totalItems > 0 && (
          <div className="dark:border-dark-700 dark:bg-dark-800 flex flex-col gap-4 rounded-b-xl border-t border-gray-200 bg-white px-4 py-4 md:flex-row md:items-center">
            <div className="order-1 flex items-center justify-center gap-2 text-sm text-gray-600 md:w-1/3 md:justify-start dark:text-gray-400">
              <span>Show</span>
              <div className="w-20">
                <Listbox
                  data={entriesOptions}
                  value={
                    entriesOptions.find((o) => o.id === itemsPerPage) ||
                    entriesOptions[0]
                  }
                  onChange={(opt: any) => {
                    setItemsPerPage(opt.id);
                    setCurrentPage(1);
                  }}
                  displayField="name"
                />
              </div>
              <span>entries</span>
            </div>

            <div className="order-2 flex justify-center md:w-1/3">
              <div className="dark:border-dark-700 dark:bg-dark-800 inline-flex items-center space-x-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="dark:hover:bg-dark-700 inline-flex size-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 dark:text-gray-400"
                >
                  ‹
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                        page === currentPage
                          ? "bg-primary-500 text-white"
                          : "dark:hover:bg-dark-700 text-gray-600 hover:bg-gray-100 dark:text-gray-300"
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(p + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="dark:hover:bg-dark-700 inline-flex size-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 dark:text-gray-400"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="order-3 flex items-center justify-center text-sm text-gray-500 select-none md:w-1/3 md:justify-end dark:text-gray-400">
              <span>
                {indexOfFirst + 1} - {Math.min(indexOfLast, totalItems)} of{" "}
                {totalItems} entries
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;