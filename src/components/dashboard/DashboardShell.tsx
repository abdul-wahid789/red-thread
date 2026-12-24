"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Droplet,
  HeartHandshake,
  Home,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  PlusCircle,
  ShieldAlert,
  User as UserIcon,
  Users,
  X,
} from "lucide-react";
import { UserAvatar } from "@/components/layout/UserMenu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { signOut, useSession } from "@/lib/auth-client";
import type { DashboardRole } from "@/lib/api/dashboard";
import { cn } from "@/lib/utils";
import { AppBreadcrumb } from "./DashboardBreadcrumb";
import { OverviewSkeleton } from "./OverviewSkeleton";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  roles: DashboardRole[];
}

const navItems: NavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["donor", "volunteer", "admin"],
  },
  {
    label: "Profile",
    href: "/dashboard/profile",
    icon: UserIcon,
    roles: ["donor", "volunteer", "admin"],
  },
  {
    label: "My Donation Requests",
    href: "/dashboard/my-donation-requests",
    icon: ListChecks,
    roles: ["donor", "volunteer", "admin"],
  },
  {
    label: "Create Request",
    href: "/dashboard/create-donation-request",
    icon: PlusCircle,
    roles: ["donor", "volunteer", "admin"],
  },
  {
    label: "All Users",
    href: "/dashboard/all-users",
    icon: Users,
    roles: ["admin"],
  },
  {
    label: "All Blood Requests",
    href: "/dashboard/all-blood-donation-request",
    icon: Droplet,
    roles: ["volunteer", "admin"],
  },
  {
    label: "Funding",
    href: "/dashboard/funding",
    icon: HeartHandshake,
    roles: ["donor", "volunteer", "admin"],
  },
];

export function normalizeDashboardRole(role?: string | null): DashboardRole {
  if (role === "admin") return "admin";
  if (role === "volunteer") return "volunteer";
  return "donor";
}

function DashboardShellInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = session?.user;
  const role = normalizeDashboardRole(
    (user as { role?: string } | undefined)?.role
  );
  const status =
    (user as { status?: string } | undefined)?.status ?? "active";
  const bloodGroup = (user as { bloodGroup?: string } | undefined)?.bloodGroup;

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  const handleSignOut = async () => {
    await signOut();
    notify.success("Signed out of RedThread.");
    router.push("/");
    router.refresh();
  };

  if (isPending || !user) {
    return (
      <div className="flex min-h-screen bg-surface">
        <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-line bg-paper p-5 lg:flex">
          <div className="flex flex-col gap-6">
            <Skeleton className="h-8 w-36" />
            <div className="flex flex-col gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          </div>
          <Skeleton className="h-14 w-full" />
        </aside>
        <main className="flex-1 p-5 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <OverviewSkeleton />
            <div className="hidden" aria-hidden="true">
              {children}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (status === "blocked") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface p-6">
        <div className="flex max-w-md flex-col items-center gap-4 rounded-xl border border-line bg-paper p-8 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-thread-soft text-thread">
            <ShieldAlert className="size-6" aria-hidden="true" />
          </span>
          <h1 className="text-xl font-semibold text-ink">Account Blocked</h1>
          <p className="text-sm text-ink-muted">
            Your account has been restricted by an administrator and cannot
            access dashboard actions.
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-10 items-center justify-center rounded-md bg-thread px-5 text-sm font-medium text-on-thread hover:bg-thread-deep"
          >
            Sign out
          </button>
          <div className="hidden" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    );
  }

  const allowedNav = navItems.filter((item) => item.roles.includes(role));

  const roleLabel =
    role === "admin"
      ? "Admin"
      : role === "volunteer"
        ? "Volunteer"
        : "Donor";

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="flex flex-col gap-4">
        {/* Top brand + Active status + Theme toggle */}
        <div className="flex items-center justify-between gap-2 px-1 pt-1">
          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Image
              src="/logo.png"
              alt=""
              width={24}
              height={20}
              className="h-5 w-auto shrink-0 object-contain"
            />
            <span className="whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-ink">
              RedThread
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1">
            <Badge
              variant="secondary"
              className="gap-1 rounded-full border-success/20 bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success"
            >
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Active
            </Badge>
            <ThemeToggle />
          </div>
        </div>

        {/* User info card at top (no green dot on avatar) */}
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3.5">
          <UserAvatar user={user} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink">
              {user.name}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-ink-muted">
                {roleLabel}
              </span>
              {bloodGroup && (
                <span className="inline-flex items-center rounded-full bg-thread px-2 py-0.5 font-mono text-[10px] font-semibold text-on-thread">
                  Blood {bloodGroup}
                </span>
              )}
            </div>
          </div>
        </div>

        <nav aria-label="Dashboard navigation" className="flex flex-col gap-1 pt-1">
          {allowedNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                  active
                    ? "border border-thread/30 bg-thread-soft text-thread-ink"
                    : "text-ink-muted hover:bg-surface hover:text-ink"
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-1 border-t border-line pt-3">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex h-9 items-center gap-2.5 rounded-md px-3 text-sm font-medium text-ink-muted transition-colors hover:bg-surface hover:text-ink"
        >
          <Home className="size-4 shrink-0" aria-hidden="true" />
          Public Home
        </Link>

        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex h-9 w-full items-center gap-2.5 rounded-md px-3 text-sm font-medium text-thread transition-colors hover:bg-thread-soft"
        >
          <LogOut className="size-4 shrink-0" aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-surface lg:flex-row">
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-paper/90 px-4 backdrop-blur-md lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt=""
            width={28}
            height={24}
            className="h-6 w-auto shrink-0 object-contain"
          />
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
            RedThread
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close sidebar" : "Open sidebar"}
            className="inline-flex size-10 items-center justify-center rounded-md text-ink hover:bg-surface"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="h-full w-68 border-r border-line bg-paper"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[272px] shrink-0 border-r border-line bg-paper lg:block">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">
          <AppBreadcrumb />
          {children}
        </div>
      </main>
    </div>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface" />
      }
    >
      <DashboardShellInner>{children}</DashboardShellInner>
    </Suspense>
  );
}
