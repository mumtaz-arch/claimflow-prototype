import { cn } from "@/lib/utils";
import type {
  ClaimStatus,
  DocumentVerificationStatus,
  PaymentStatus,
  ProjectStatus,
  RetentionStatus,
} from "@/types";

type AnyStatus =
  | ProjectStatus
  | ClaimStatus
  | DocumentVerificationStatus
  | PaymentStatus
  | RetentionStatus;

const STATUS_STYLES: Record<AnyStatus, string> = {
  // Project
  Active: "bg-blue-50 text-blue-800 border-blue-200",
  "On Hold": "bg-amber-50 text-amber-800 border-amber-200",
  Completed: "bg-emerald-50 text-emerald-800 border-emerald-200",

  // Claim
  Draft: "bg-slate-100 text-slate-700 border-slate-200",
  Submitted: "bg-blue-50 text-blue-800 border-blue-200",
  "Under Review": "bg-indigo-50 text-indigo-800 border-indigo-200",
  "Revision Required": "bg-amber-50 text-amber-800 border-amber-200",
  Approved: "bg-teal-50 text-teal-800 border-teal-200",
  Rejected: "bg-red-50 text-red-800 border-red-200",
  Paid: "bg-emerald-50 text-emerald-800 border-emerald-200",

  // Document
  Verified: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "Pending Review": "bg-blue-50 text-blue-800 border-blue-200",
  "Needs Revision": "bg-amber-50 text-amber-800 border-amber-200",

  // Payment
  Unpaid: "bg-slate-100 text-slate-700 border-slate-200",
  "Partially Paid": "bg-amber-50 text-amber-800 border-amber-200",
  Overdue: "bg-red-50 text-red-800 border-red-200",

  // Retention
  Held: "bg-slate-100 text-slate-700 border-slate-200",
  "Approaching Release": "bg-amber-50 text-amber-800 border-amber-200",
  "Eligible for Release": "bg-blue-50 text-blue-800 border-blue-200",
  Released: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export function StatusBadge({
  status,
  className,
}: {
  status: AnyStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        STATUS_STYLES[status] ?? "bg-slate-100 text-slate-700 border-slate-200",
        className
      )}
    >
      {status}
    </span>
  );
}
