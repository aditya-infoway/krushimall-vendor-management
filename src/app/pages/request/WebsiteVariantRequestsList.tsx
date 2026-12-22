// WebsiteVariantRequestsList.tsx
import { useEffect, useState } from "react";
import apiHelper from "@/utils/apiHelper";
import { useNavigate } from "react-router";
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import { toast } from "sonner";
import { Button } from "@/components/ui";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";

type RequestRow = {
  id: number;
  requestId: number;
  productName?: string | null;
  variantCode?: string | null;
  exShowroomPrice?: number | null;
  horsePower?: number | null;
  fuelType?: string | null;
  state?: string | null;
  city?: string | null;
  status: string; // "INACTIVE" = pending, "ACTIVE" = live
  isCompleted: boolean;
  createdAt: string;
  masterWebsiteVariantId?: number;
  vendor?: { id: number; name?: string; email?: string; number?: string };
  category?: { id: number; categoryName: string } | null;
  brand?: { id: number; brandName: string } | null;
  model?: { id: number; modelName: string } | null;
  variant?: { id: number; variantName: string } | null;
  modelYear?: { id: number; modelYear: number } | null;
};

export default function WebsiteVariantRequestsList() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<RequestRow[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "ACTIVE" | "INACTIVE"
  >("ALL");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const fetchRows = async () => {
    try {
      setLoading(true);
      const params: any = { page: 1, limit: 100 }; // small dataset → fetch all then filter client-side
      const res = await apiHelper.get("/vendoradmin/website-variant-requests", {
        params,
      });
      const data = res?.data?.data ?? res?.data ?? [];
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Failed to load requests:", e);
      toast.error("Failed to load website variant requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const q = search.toLowerCase();
  const filtered = rows.filter((r) => {
    const matchesSearch =
      r.productName?.toLowerCase().includes(q) ||
      r.variantCode?.toLowerCase().includes(q) ||
      r.vendor?.name?.toLowerCase().includes(q) ||
      r.vendor?.email?.toLowerCase().includes(q) ||
      r.brand?.brandName?.toLowerCase().includes(q) ||
      r.model?.modelName?.toLowerCase().includes(q) ||
      r.variant?.variantName?.toLowerCase().includes(q);

    const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  const handleToggleStatus = async (id: number, current: string) => {
    const next = current === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    // optimistic
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: next } : r)),
    );
    try {
      await apiHelper.patch(
        `/vendoradmin/website-variant-requests/${id}/toggle-status`,
      );
      if (next === "ACTIVE") {
        toast.success("Approved — now live on website");
      } else {
        toast.error("Set to pending — hidden from website");
      }
    } catch (e) {
      console.error(e);
      toast.error("Failed to update status");
      fetchRows();
    }
  };

  const handleView = (row: RequestRow) => {
    // adjust to your actual detail route; for now navigate to master variant detail
    navigate(`/master/variant/website/create?id=${row.masterWebsiteVariantId}`);
  };

  const getPageNumbers = (
    current: number,
    total: number,
  ): (number | "...")[] => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages: (number | "...")[] = [];
    if (current <= 4) pages.push(1, 2, 3, 4, 5, "...", total);
    else if (current >= total - 3)
      pages.push(1, "...", total - 4, total - 3, total - 2, total - 1, total);
    else pages.push(1, "...", current - 1, current, current + 1, "...", total);
    return pages;
  };

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Website Variant Requests
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            Vendor-submitted website variants. Toggle ACTIVE to publish on the
            website, INACTIVE to keep pending.
          </p>
        </div>
      </div>

      {/* Search + status filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-md">
          <MagnifyingGlassIcon className="absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search product, variant, vendor..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="dark:border-dark-500 dark:bg-dark-800 w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm outline-none"
          />
        </div>

        <div className="dark:border-dark-500 dark:bg-dark-800 flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-1">
          {(["ALL", "INACTIVE", "ACTIVE"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setStatusFilter(s);
                setCurrentPage(1);
              }}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === s
                  ? "bg-primary-500 text-white"
                  : "dark:hover:bg-dark-700 text-gray-600 hover:bg-gray-100 dark:text-gray-300"
              }`}
            >
              {s === "ALL" ? "All" : s === "INACTIVE" ? "Pending" : "Live"}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table
            hoverable
            className="w-full min-w-200 text-left [&_.table-th]:font-semibold"
          >
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                <Th className="w-16 py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  S.No
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Vendor
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Category
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Brand
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Model
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Variant Name
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Variant Code
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Product Name
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Price
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Status
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  View
                </Th>
                <Th className="py-3.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Created
                </Th>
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
                  <Td className="dark:text-dark-200 py-4 text-gray-600">
                    <div className="flex flex-col">
                      <span className="font-medium">
                        {item.vendor?.name || "-"}
                      </span>
                      <span className="text-xs text-gray-400">
                        {item.vendor?.email || ""}
                      </span>
                    </div>
                  </Td>
                  <Td className="dark:text-dark-200 py-4 text-gray-600">
                    {item.category?.categoryName || "-"}
                  </Td>
                  <Td className="dark:text-dark-200 py-4 text-gray-600">
                    {item.brand?.brandName || "-"}
                  </Td>
                  <Td className="dark:text-dark-200 py-4 text-gray-600">
                    {item.model?.modelName || "-"}
                  </Td>
                  <Td className="dark:text-dark-200 py-4 text-gray-600">
                    {item.variant?.variantName || "-"}
                  </Td>
                  <Td className="dark:text-dark-200 py-4 text-gray-600">
                    {item.variantCode || "-"}
                  </Td>
                  <Td className="py-4 font-medium text-gray-900 dark:text-gray-300">
                    {item.productName || "-"}
                  </Td>
                  <Td className="dark:text-dark-200 py-4 text-gray-600">
                    {item.exShowroomPrice != null
                      ? `₹${item.exShowroomPrice.toLocaleString("en-IN")}`
                      : "-"}
                  </Td>
                  <Td className="py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(item.id, item.status)}
                        className={`relative h-6 w-12 rounded-full transition-all ${
                          item.status === "ACTIVE"
                            ? "bg-primary-500"
                            : "dark:bg-dark-600 bg-gray-300"
                        }`}
                        title={
                          item.status === "ACTIVE"
                            ? "Live — click to hide"
                            : "Pending — click to publish"
                        }
                      >
                        <span
                          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                            item.status === "ACTIVE" ? "left-6.5" : "left-0.5"
                          }`}
                        />
                      </button>
                      <span
                        className={`text-xs font-semibold ${item.status === "ACTIVE" ? "text-green-600" : "text-amber-600"}`}
                      >
                        {item.status === "ACTIVE" ? "Live" : "Pending"}
                      </span>
                    </div>
                  </Td>
                  <Td className="py-4 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          `/request/WebsiteVariantRequestView/${item.id}`,
                        )
                      }
                      className="dark:hover:bg-dark-600 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
                      title="View"
                    >
                      <EyeIcon className="size-5" />
                    </button>
                  </Td>
                  <Td className="py-4 text-gray-500 dark:text-gray-400">
                    {new Date(item.createdAt).toLocaleDateString("en-IN")}
                  </Td>
                </Tr>
              ))}

              {currentItems.length === 0 && (
                <Tr>
                  <Td
                    colSpan={11}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    {loading
                      ? "Loading..."
                      : "No website variant requests found"}
                  </Td>
                </Tr>
              )}
            </TBody>
          </Table>
        </div>

        {/* Footer with pagination */}
        {totalItems > 0 && (
          <div className="dark:border-dark-700 dark:bg-dark-800 flex flex-col gap-4 rounded-b-xl border-t border-gray-200 bg-white px-4 py-4 md:flex-row md:items-center">
            <div className="order-1 flex items-center justify-center gap-2 text-sm text-gray-600 md:w-1/3 md:justify-start dark:text-gray-400">
              Show {itemsPerPage} entries
            </div>
            <div className="order-2 flex justify-center md:w-1/3">
              <div className="dark:border-dark-700 dark:bg-dark-800 inline-flex items-center space-x-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="dark:hover:bg-dark-700 inline-flex size-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 dark:text-gray-400"
                >
                  <ChevronLeftIcon className="size-4" />
                </button>
                {getPageNumbers(currentPage, totalPages).map((p, i) =>
                  p === "..." ? (
                    <span
                      key={`e-${i}`}
                      className="inline-flex size-8 items-center justify-center text-sm text-gray-400"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setCurrentPage(p)}
                      className={`inline-flex size-8 items-center justify-center rounded-md text-sm font-medium ${
                        p === currentPage
                          ? "bg-primary-500 text-white"
                          : "dark:hover:bg-dark-700 text-gray-600 hover:bg-gray-100 dark:text-gray-300"
                      }`}
                    >
                      {p}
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
                  <ChevronRightIcon className="size-4" />
                </button>
              </div>
            </div>
            <div className="order-3 flex items-center justify-center text-sm text-gray-500 md:w-1/3 md:justify-end dark:text-gray-400">
              {totalItems === 0 ? 0 : indexOfFirst + 1} -{" "}
              {Math.min(indexOfLast, totalItems)} of {totalItems} entries
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
