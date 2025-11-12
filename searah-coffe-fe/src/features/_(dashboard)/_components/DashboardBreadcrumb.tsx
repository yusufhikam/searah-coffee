"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

export default function DashboardBreadcrumb() {
  const pathname = usePathname();
  const breadLinks =
    pathname === "/admin/dashboard" ? ["admin"] : pathname.split("/").slice(1);

  return (
    <Breadcrumb className="mt-10">
      <BreadcrumbList>
        {breadLinks.map((link, index) => (
          <Fragment key={index}>
            <BreadcrumbItem>
              <BreadcrumbLink
                href={`${link === "admin" ? "/admin/dashboard" : "#"}`}
                className={`${index === breadLinks.length - 1 && "pointer-events-none font-bold"}`}
              >
                {link === "admin" ? "DASHBOARD" : link.toUpperCase()}
              </BreadcrumbLink>
              <BreadcrumbSeparator hidden={index === breadLinks.length - 1} />
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
