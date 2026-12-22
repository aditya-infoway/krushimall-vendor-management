// src/pages/vendor-admin/WebsiteVariantRequestView.tsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import apiHelper from "@/utils/apiHelper";
import { Button } from "@/components/ui";
import {
  DocumentTextIcon,
  TableCellsIcon,
  PhotoIcon,
  DocumentIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

// Match these titles to your create form's 7 steps.
const STEPS = [
  { key: "basic", title: "Basic Info" },
  { key: "engine", title: "Engine" },
  { key: "transmission", title: "Transmission" },
  { key: "hydraulic", title: "Hydraulic" },
  { key: "pricing", title: "Pricing" },
  { key: "location", title: "Location" },
  { key: "media", title: "Images & Documents" },
] as const;

// Which fields belong to which step (same as your create form).
const STEP_FIELDS: Record<string, string[]> = {
  basic: [
    "productName",
    "variantCode",
    "productCode",
    "skuCode",
    "launchYear",
    "country",
    "tractorStatus",
    "driveType",
    "shortDescription",
    "highlight1",
    "highlight2",
    "highlight3",
    "highlight4",
    "highlight5",
    "redColor",
    "blueColor",
    "greenColor",
    "orangeColor",
    "blackColor",
    "whiteColor",
    "customColor",
    "customColorName",
    "customColorCode",
    "stockStatus",
    "seoTitle",
    "seoUrl",
    "metaDescription",
    "keywords",
    "isUpcoming",
  ],
  engine: [
    "engineType",
    "fuelType",
    "horsePower",
    "numberOfCylinders",
    "cubicCapacity",
    "ratedRpm",
    "aspiratedType",
    "emissionNorms",
    "coolingSystem",
    "airFilterType",
    "maximumTorque",
    "torqueRpm",
    "torqueBackup",
    "engineCondition",
  ],
  transmission: [
    "clutchType",
    "forwardGears",
    "reverseGears",
    "gearType",
    "transmissionType",
    "ptoHp",
    "ptoRpm",
    "ptoType",
    "ptoPosition",
    "creeperGears",
    "shuttleShift",
    "sideShiftGear",
    "powerShuttle",
    "hiLoGears",
    "multiSpeedPto",
    "reversePto",
    "superReducer",
  ],
  hydraulic: [
    "liftingCapacity",
    "liftingCapacityAt610mm",
    "hydraulicType",
    "addc",
    "positionControl",
    "draftControl",
    "controlType",
    "remoteValveType",
    "numberOfRemoteValves",
    "threePointLinkage",
    "linkageCategory",
    "topLink",
    "draftSensitivity",
    "externalHydraulicCylinder",
    "selfLevelling",
    "quickHitch",
    "downPositionControl",
    "loadSensing",
    "flowControl",
    "returnToDepth",
    "transportLock",
  ],
  pricing: [
    "exShowroomPrice",
    "onRoadPrice",
    "currency",
    "gst",
    "tcsApplicable",
    "tcsPercentage",
    "financeAvailable",
    "emiAvailable",
    "downPayment",
    "offerPrice",
    "negotiable",
    "exchangeOffer",
  ],
  location: [
    "state",
    "district",
    "taluka",
    "city",
    "pincode",
    "landmark",
    "fullAddress",
    "searchLocation",
    "latitude",
    "longitude",
  ],
  media: [
    "frontView",
    "leftView",
    "rightView",
    "rearView",
    "engineView",
    "dashboardView",
    "tyreView",
    "hydraulicView",
    "ptoView",
    "chassisNumber",
    "rcBook",
    "additionalImage1",
    "additionalImage2",
    "additionalImage3",
    "additionalImage4",
    "additionalImage5",
    "brochure",
    "warrantyCard",
    "insuranceCertificate",
    "invoice",
    "others",
  ],
};

const IMAGE_FIELDS = new Set([
  "frontView",
  "leftView",
  "rightView",
  "rearView",
  "engineView",
  "dashboardView",
  "tyreView",
  "hydraulicView",
  "ptoView",
  "chassisNumber",
  "rcBook",
  "additionalImage1",
  "additionalImage2",
  "additionalImage3",
  "additionalImage4",
  "additionalImage5",
]);

const DOC_FIELDS = new Set([
  "brochure",
  "warrantyCard",
  "insuranceCertificate",
  "invoice",
  "others",
]);

const labelize = (k: string) =>
  k
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();

const isMedia = (v: any) => typeof v === "string" && v.startsWith("/uploads/");

const fileKind = (url: string) => {
  const clean = (url || "").split("?")[0].toLowerCase();
  const ext = clean.split(".").pop() || "";
  if (["pdf"].includes(ext)) return "pdf";
  if (["xls", "xlsx", "csv"].includes(ext)) return "xls";
  if (["doc", "docx"].includes(ext)) return "doc";
  if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) return "img";
  return "file";
};

const DocIcon = ({ url }: { url: string }) => {
  const kind = fileKind(url);
  if (kind === "pdf")
    return <DocumentTextIcon className="size-6 text-red-500" />;
  if (kind === "xls")
    return <TableCellsIcon className="size-6 text-green-600" />;
  if (kind === "doc") return <DocumentIcon className="size-6 text-blue-600" />;
  if (kind === "img") return <PhotoIcon className="size-6 text-purple-500" />;
  return <DocumentIcon className="size-6 text-gray-500" />;
};

export default function WebsiteVariantRequestView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await apiHelper.get(
          `/vendoradmin/website-variant-requests/${id}`,
        );
        setData(res?.data?.data ?? res?.data ?? null);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!data) return <div className="p-6 text-red-500">Request not found.</div>;

  const current = STEPS[step];
  const fields = STEP_FIELDS[current.key];

  const renderValue = (key: string, val: any) => {
    if (val === null || val === undefined || val === "")
      return <span className="text-gray-400">—</span>;

    if (typeof val === "boolean") return <span>{val ? "Yes" : "No"}</span>;

    // 👇 Documents FIRST (before the image/media branch)
    if (DOC_FIELDS.has(key)) {
      const url = apiHelper.getImageUrl(val);
      const filename = String(val).split("/").pop() || "document";
      return (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="text-primary-600 inline-flex items-center gap-2 underline"
          title={filename}
        >
          <DocIcon url={url} />
          <span className="truncate text-sm">{filename}</span>
        </a>
      );
    }

    // Images
    if (IMAGE_FIELDS.has(key)) {
      const url = apiHelper.getImageUrl(val);
      return (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="text-primary-600 underline"
        >
          <img
            src={url}
            alt={key}
            className="mt-1 h-20 w-28 rounded border object-cover"
          />
        </a>
      );
    }

    if (Array.isArray(val)) return <span>{val.join(", ")}</span>;
    if (typeof val === "object") return <span>{JSON.stringify(val)}</span>;
    return <span>{String(val)}</span>;
  };

  return (
    <div className="min-h-screen space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold md:text-2xl">
            Website Variant Request — View
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {data.productName || "—"}{" "}
            {data.status && (
              <span
                className={`ml-2 rounded px-2 py-0.5 text-xs font-medium ${
                  data.status === "ACTIVE"
                    ? "bg-green-100 text-green-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {data.status === "ACTIVE" ? "Live" : "Pending"}
              </span>
            )}
          </p>
        </div>
        <Button color="neutral" onClick={() => navigate(-1)}>
          Back
        </Button>
      </div>

      {/* Stepper */}
      <div className="flex flex-wrap gap-2">
        {STEPS.map((s, i) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setStep(i)}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium ${
              i === step
                ? "bg-primary-500 border-primary-500 text-white"
                : "dark:border-dark-500 dark:hover:bg-dark-700 border-gray-300 text-gray-600 hover:bg-gray-50 dark:text-gray-300"
            }`}
          >
            {i + 1}. {s.title}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className="dark:border-dark-700 dark:bg-dark-800 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-base font-semibold">{current.title}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {fields.map((key) => (
            <div key={key} className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
                {labelize(key)}
              </label>
              <div className="dark:border-dark-600 dark:bg-dark-700 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 dark:text-gray-200">
                {renderValue(key, data[key])}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next */}
      <div className="flex items-center justify-between">
        <Button
          color="neutral"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
        >
          <ChevronLeftIcon className="size-4" /> Previous
        </Button>
        <span className="text-sm text-gray-500">
          Step {step + 1} of {STEPS.length}
        </span>
        <Button
          color="primary"
          onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
          disabled={step === STEPS.length - 1}
        >
          Next <ChevronRightIcon className="size-4" />
        </Button>
      </div>
    </div>
  );
}
