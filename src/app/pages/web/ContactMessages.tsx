import { useState, useEffect } from "react";
import apiHelper from "@/utils/apiHelper";
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { Listbox } from "@/components/shared/form/StyledListbox";
import { toast } from "sonner";

type ContactStatus = "NEW" | "READ" | "RESOLVED";

type ContactMessage = {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  message: string;
  status: ContactStatus;
  createdAt: string;
};

const entriesOptions = [10, 20, 30, 50, 100].map((n) => ({
  id: n,
  name: String(n),
}));

const statusOptions: ContactStatus[] = ["NEW", "READ", "RESOLVED"];

const statusStyles: Record<ContactStatus, string> = {
  NEW: "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400",
  READ: "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400",
  RESOLVED:
    "bg-green-50 text-green-600 dark:bg-green-950/40 dark:text-green-400",
};

const ContactMessages = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [search, setSearch] = useState("");
  const [showFilterBar, setShowFilterBar] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const getMessages = async () => {
    try {
      // backend max 100 deta hai
      const res = await apiHelper.get("/vendoradmin/contact?limit=100");
      setMessages(res.messages ?? []);
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  useEffect(() => {
    getMessages();
  }, []);

  const handleStatusChange = async (item: ContactMessage, status: string) => {
    try {
      await apiHelper.patch(`/vendoradmin/contact/${item.id}/status`, {
        status,
      });
      toast.success("Status updated");
      setMessages((prev) =>
        prev.map((m) =>
          m.id === item.id ? { ...m, status: status as ContactStatus } : m,
        ),
      );
      setSelected((prev) =>
        prev && prev.id === item.id
          ? { ...prev, status: status as ContactStatus }
          : prev,
      );
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to update status");
    }
  };

  // Eye click: message khule aur NEW ho toh READ mark ho jaye
  const openMessage = (item: ContactMessage) => {
    setSelected(item);
    if (item.status === "NEW") handleStatusChange(item, "READ");
  };

  const statusFilterOptions = [
    { id: "All", name: "All Status" },
    ...statusOptions.map((s) => ({ id: s, name: s })),
  ];

  const q = search.trim().toLowerCase();
  const filtered = messages.filter((m) => {
    const matchesSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      (m.phone ?? "").toLowerCase().includes(q) ||
      (m.subject ?? "").toLowerCase().includes(q) ||
      m.message.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "All" || m.status === statusFilter;
    return matchesSearch && matchesStatus;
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
            Contact Messages
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            Messages sent by customers from the website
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
          placeholder="Search name, email, subject, message..."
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
                Status
              </span>
              <Listbox
                data={statusFilterOptions}
                value={
                  statusFilterOptions.find((o) => o.id === statusFilter) ||
                  statusFilterOptions[0]
                }
                onChange={(opt: any) => {
                  setStatusFilter(opt.id);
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
            className="w-full min-w-300 text-left [&_.table-th]:font-semibold"
          >
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                {[
                  "S.No",
                  "Date",
                  "Name",
                  "Email",
                  "Phone",
                  "Subject",
                  "Message",
                  "Status",
                  "Actions",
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
                    {item.name}
                  </Td>
                  <Td className="dark:text-dark-200 py-4 text-gray-600">
                    {item.email}
                  </Td>
                  <Td className="dark:text-dark-200 py-4 whitespace-nowrap text-gray-600">
                    {item.phone || "-"}
                  </Td>
                  <Td className="dark:text-dark-200 max-w-48 truncate py-4 text-gray-600">
                    {item.subject || "-"}
                  </Td>
                  <Td className="dark:text-dark-200 max-w-64 truncate py-4 text-gray-600">
                    {item.message}
                  </Td>
                  <Td className="py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </Td>
                  <Td className="py-4">
                    <button
                      type="button"
                      title="View message"
                      onClick={() => openMessage(item)}
                      className="dark:hover:bg-dark-600 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-blue-600"
                    >
                      <EyeIcon className="size-4.5" />
                    </button>
                  </Td>
                </Tr>
              ))}

              {currentItems.length === 0 && (
                <Tr>
                  <Td
                    colSpan={9}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    No messages found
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

      {/* Message details */}
      {selected && (
        <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white p-6 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Message from {selected.name}
            </h3>
            <button
              onClick={() => setSelected(null)}
              className="dark:hover:bg-dark-600 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            >
              <XMarkIcon className="size-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <p>
              <span className="font-medium">Email: </span>
              <a
                href={`mailto:${selected.email}`}
                className="text-primary-600 hover:underline"
              >
                {selected.email}
              </a>
            </p>
            <p>
              <span className="font-medium">Phone: </span>
              {selected.phone ? (
                <a
                  href={`tel:${selected.phone}`}
                  className="text-primary-600 hover:underline"
                >
                  {selected.phone}
                </a>
              ) : (
                "-"
              )}
            </p>
            <p>
              <span className="font-medium">Subject: </span>
              {selected.subject || "-"}
            </p>
            <p>
              <span className="font-medium">Date: </span>
              {new Date(selected.createdAt).toLocaleString("en-GB")}
            </p>
          </div>

          <p className="dark:bg-dark-700/60 mt-4 rounded-lg bg-gray-50 p-4 text-sm leading-relaxed whitespace-pre-wrap">
            {selected.message}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium">Status:</span>
            {statusOptions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleStatusChange(selected, s)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-opacity ${statusStyles[s]} ${
                  selected.status === s
                    ? "ring-primary-500 ring-2"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactMessages;