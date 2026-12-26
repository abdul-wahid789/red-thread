"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const segmentLabels: Record<string, string> = {
  dashboard: "Overview",
  profile: "Profile",
  "my-donation-requests": "My Donation Requests",
  "create-donation-request": "Create Request",
  "edit-donation-request": "Edit Request",
  "all-users": "All Users",
  appeals: "Unblock Appeals",
  donors: "Donor Info",
  "all-blood-donation-request": "All Blood Requests",
  funding: "Funding",
  feedback: "Feedback",
  "ai-assistant": "AI Assistant",
  "blood-requests": "Blood Requests",
  "donation-requests": "Donation Requests",
  success: "Payment Successful",
  cancel: "Payment Canceled",
};

export function AppBreadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = (() => {
    if (
      segments[0] === "dashboard" &&
      segments[1] === "edit-donation-request" &&
      segments[2]
    ) {
      return [
        { href: "/dashboard/my-donation-requests", label: "Requests" },
        {
          href: `/dashboard/donation-requests/${segments[2]}`,
          label: "Edit Request",
        },
        { href: pathname, label: "Details" },
      ];
    }

    if (
      segments[0] === "dashboard" &&
      segments[1] === "donation-requests" &&
      segments[2]
    ) {
      return [
        { href: "/dashboard/my-donation-requests", label: "Requests" },
        { href: pathname, label: "Details" },
      ];
    }

    return segments.map((seg, index) => {
      const href = `/${segments.slice(0, index + 1).join("/")}`;
      const isId = /^[a-f0-9]{24}$/i.test(seg) || seg.length > 18;
      const label = segmentLabels[seg] ?? (isId ? "Details" : seg);
      return { href, label };
    });
  })();

  return (
    <Breadcrumb className="mb-5">
      <BreadcrumbList>
        <BreadcrumbItem>
          <Link
            href="/"
            className="transition-colors hover:text-ink"
          >
            Home
          </Link>
        </BreadcrumbItem>

        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <Fragment key={crumb.href}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                ) : (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-ink"
                  >
                    {crumb.label}
                  </Link>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
