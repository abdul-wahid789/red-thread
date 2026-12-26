"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Droplet,
  HeartHandshake,
  History,
  Home,
  LayoutDashboard,
  ListChecks,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  MoreHorizontal,
  PlusCircle,
  ShieldAlert,
  Sparkles,
  User as UserIcon,
  Users,
  X,
} from "lucide-react";
import { UserAvatar } from "@/components/layout/UserMenu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { AiChatWidget } from "@/components/ai/AiChatWidget";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { signOut, useSession } from "@/lib/auth-client";
import type { DashboardRole } from "@/lib/api/dashboard";
import { cn } from "@/lib/utils";
import { BlockedUserDashboard } from "./BlockedUserDashboard";
import { AppBreadcrumb } from "./DashboardBreadcrumb";
import { OverviewSkeleton } from "./OverviewSkeleton";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  roles: DashboardRole[];
  matchPrefixes?: string[];
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: "Workspace",
    items: [
      {
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
        roles: ["donor", "volunteer", "admin"],
      },
      {
        label: "My Donation Requests",
        href: "/dashboard/my-donation-requests",
        icon: ListChecks,
        roles: ["donor", "volunteer", "admin"],
        matchPrefixes: [
          "/dashboard/donation-requests",
          "/dashboard/edit-donation-request",
        ],
      },
      {
        label: "Create Request",
        href: "/dashboard/create-donation-request",
        icon: PlusCircle,
        roles: ["donor", "volunteer", "admin"],
      },
      {
        label: "AI Assistant",
        href: "/dashboard/ai-assistant",
        icon: Sparkles,
        roles: ["donor", "volunteer", "admin"],
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        label: "All Blood Requests",
        href: "/dashboard/all-blood-donation-request",
        icon: Droplet,
        roles: ["volunteer", "admin"],
      },
      {
        label: "All Users",
        href: "/dashboard/all-users",
        icon: Users,
        roles: ["admin"],
      },
      {
        label: "Unblock Appeals",
        href: "/dashboard/appeals",
        icon: ShieldAlert,
        roles: ["admin"],
      },
    ],
  },
  {
    title: "Account & Support",
    items: [
      {
        label: "Funding",
        href: "/dashboard/funding",
        icon: HeartHandshake,
        roles: ["donor", "volunteer", "admin"],
      },
      {
        label: "Feedback",
        href: "/dashboard/feedback",
        icon: MessageSquare,
        roles: ["donor", "volunteer", "admin"],
      },
      {
        label: "Profile",
        href: "/dashboard/profile",
        icon: UserIcon,
        roles: ["donor", "volunteer", "admin"],
      },
    ],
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
  const isBlocked = status === "blocked";
  const bloodGroup = (user as { bloodGroup?: string } | undefined)?.bloodGroup;
  const district = (user as { district?: string } | undefined)?.district;
  const isBlockedReadOnlyRoute =
    pathname === "/dashboard/my-donation-requests" ||
    pathname.startsWith("/dashboard/donation-requests/");

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  const handleSignOut = async () => {
    await signOut();
    notify.success("Signed out of RedThread.");
    router.replace("/login");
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

  const visibleGroups = navGroups
    .map((group) => ({
      title: group.title,
      items: group.items.filter((item) => item.roles.includes(role)),
    }))
    .filter((group) => group.items.length > 0);

  const roleLabel =
    role === "admin"
      ? "Admin"
      : role === "volunteer"
        ? "Volunteer"
        : "Donor";

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto p-4">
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
            {isBlocked ? (
              <Badge
                variant="secondary"
                className="gap-1 rounded-full border-thread/30 bg-thread-soft px-2 py-0.5 text-[10px] font-semibold text-thread-ink"
              >
                Blocked
              </Badge>
            ) : (
              <Badge
                variant="secondary"
                className="gap-1 rounded-full border-success/20 bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success"
              >
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                Active
              </Badge>
            )}
            <ThemeToggle />
          </div>
        </div>

        {/* User info card at top (no green dot on avatar) */}
        <div className="rounded-2xl border border-line bg-paper p-3.5 shadow-2xs">
          <div className="flex items-start gap-3">
            <UserAvatar user={user} size="md" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1.5">
                <p className="truncate text-[15px] leading-tight font-semibold text-ink">
                  {user.name}
                </p>
                {!isBlocked && (
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Account profile settings"
                    title="Profile settings"
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                  >
                    <MoreHorizontal className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
              {user.email && (
                <p className="mt-0.5 text-[11.5px] leading-snug break-all text-ink-muted">
                  {user.email}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                  {roleLabel}
                </span>
                {bloodGroup && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-thread px-2.5 py-0.5 font-mono text-[11px] font-semibold text-on-thread">
                    <Droplet className="size-2.5" aria-hidden="true" />
                    Blood {bloodGroup}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {isBlocked ? (
          <nav
            aria-label="Restricted dashboard navigation"
            className="flex flex-col gap-4 pt-1"
          >
            <div className="flex flex-col gap-1">
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex h-10 items-center gap-2.5 rounded-lg border px-2.5 text-sm transition-all",
                  !isBlockedReadOnlyRoute
                    ? "border-thread/25 bg-thread-soft/75 font-semibold text-thread-ink"
                    : "border-transparent font-medium text-ink-muted hover:bg-surface hover:text-ink"
                )}
              >
                <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
                <span>Account Restricted</span>
              </Link>
              <Link
                href="/dashboard/my-donation-requests"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex h-10 items-center justify-between gap-2 rounded-lg border px-2.5 text-sm transition-all",
                  isBlockedReadOnlyRoute
                    ? "border-thread/25 bg-thread-soft/75 font-semibold text-thread-ink"
                    : "border-transparent font-medium text-ink-muted hover:bg-surface hover:text-ink"
                )}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <History className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">Past History</span>
                </span>
                <span className="rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                  Read-Only
                </span>
              </Link>
            </div>

            <div className="flex flex-col gap-1">
              <p className="px-2.5 pb-1 text-[10px] font-semibold tracking-wider text-ink-muted/75 uppercase">
                Suspended Features
              </p>
              {[
                { label: "Create Request", icon: PlusCircle },
                { label: "Profile Settings", icon: UserIcon },
                { label: "AI Assistant", icon: Sparkles },
              ].map((locked) => {
                const LockedIcon = locked.icon;
                return (
                  <div
                    key={locked.label}
                    aria-disabled="true"
                    className="flex h-9 items-center justify-between rounded-lg px-2.5 text-xs font-medium text-ink-muted/60"
                  >
                    <span className="flex items-center gap-2.5">
                      <LockedIcon className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{locked.label}</span>
                    </span>
                    <Lock className="size-3 shrink-0" aria-hidden="true" />
                  </div>
                );
              })}
            </div>
          </nav>
        ) : (
          <nav
            aria-label="Dashboard navigation"
            className="flex flex-col gap-4 pt-1"
          >
            {visibleGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-1">
                <p className="px-2.5 pb-1 text-[10px] font-semibold tracking-wider text-ink-muted/75 uppercase">
                  {group.title}
                </p>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    Boolean(
                      item.matchPrefixes?.some((prefix) =>
                        pathname.startsWith(prefix)
                      )
                    );

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative flex h-11 items-center gap-3 rounded-xl border px-2.5 text-sm transition-all",
                        active
                          ? "border-line/80 bg-surface font-semibold text-thread-ink shadow-2xs"
                          : "border-transparent font-medium text-ink-muted hover:border-line/70 hover:bg-surface/70 hover:text-ink"
                      )}
                    >
                      {active && (
                        <span
                          className="absolute top-2.5 bottom-2.5 left-0 w-1 rounded-r-full bg-thread"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={cn(
                          "inline-flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                          active
                            ? "bg-thread text-on-thread shadow-2xs"
                            : "bg-surface text-ink-muted group-hover:bg-paper group-hover:text-ink"
                        )}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        )}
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
            className="h-full w-76 border-r border-line bg-paper"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[296px] shrink-0 border-r border-line bg-paper lg:block">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">
          <AppBreadcrumb />
          {isBlocked && !isBlockedReadOnlyRoute ? (
            <BlockedUserDashboard
              user={{
                name: user.name,
                email: user.email,
                bloodGroup,
                district,
              }}
              onSignOut={handleSignOut}
            />
          ) : (
            children
          )}
        </div>
      </main>
      {!isBlocked && <AiChatWidget />}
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
