"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Loader2,
  MoreVertical,
  Pencil,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  User as UserIcon,
  UserCheck,
  UserX,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { normalizeDashboardRole } from "@/components/dashboard/DashboardShell";
import { RequestsTableSkeleton } from "@/components/dashboard/RequestsTableSkeleton";
import { UserAvatar } from "@/components/layout/UserMenu";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  listAllUsers,
  updateUserByAdmin,
  updateUserRole,
  updateUserStatus,
  type PaginatedUsers,
  type UserProfile,
} from "@/lib/api/users";
import { useSession } from "@/lib/auth-client";
import { districts, getUpazilasByDistrict } from "@/lib/geo/bangladesh";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | "active" | "blocked";
const PAGE_LIMIT = 8;
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export default function AllUsersPage() {
  const { data: session } = useSession();
  const currentUser = session?.user;
  const role = normalizeDashboardRole(
    (currentUser as { role?: string } | undefined)?.role
  );
  const isAdmin = role === "admin";

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<PaginatedUsers | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [editName, setEditName] = useState("");
  const [editBloodGroup, setEditBloodGroup] = useState("");
  const [editDistrict, setEditDistrict] = useState(districts[0]);
  const [editUpazila, setEditUpazila] = useState(
    () => getUpazilasByDistrict(districts[0])[0] ?? ""
  );
  const [editRole, setEditRole] = useState<"donor" | "volunteer" | "admin">(
    "donor"
  );
  const [editStatus, setEditStatus] = useState<"active" | "blocked">("active");
  const [savingEdit, setSavingEdit] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!isAdmin) return;
    let cancelled = false;

    listAllUsers({
      status: statusFilter,
      q: debouncedSearch || undefined,
      page,
      limit: PAGE_LIMIT,
    })
      .then((data) => {
        if (!cancelled) setResult(data);
      })
      .catch((err) => {
        if (!cancelled) {
          notify.error(
            err instanceof Error ? err.message : "Failed to load users."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isAdmin, statusFilter, debouncedSearch, page]);

  if (!isAdmin) {
    return (
      <div className="flex max-w-lg flex-col items-start gap-4 rounded-lg border border-thread/30 bg-paper p-6">
        <span className="inline-flex size-10 items-center justify-center rounded-md bg-thread-soft text-thread">
          <ShieldAlert className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-lg font-semibold text-ink">
            Admin Access Required
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Only administrators can manage platform users, roles, and account
            statuses.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex h-9 items-center rounded-md bg-ink px-4 text-sm font-medium text-paper hover:opacity-90"
        >
          Back to Overview
        </Link>
      </div>
    );
  }

  const handleFilterChange = (nextFilter: StatusFilter) => {
    setLoading(true);
    setStatusFilter(nextFilter);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setLoading(true);
    setPage(nextPage);
  };

  const refreshList = async () => {
    const fresh = await listAllUsers({
      status: statusFilter,
      page,
      limit: PAGE_LIMIT,
    });
    setResult(fresh);
  };

  const openEditModal = (u: UserProfile) => {
    const resolvedDistrict =
      u.district && districts.includes(u.district) ? u.district : districts[0];
    const availableUpazilas = getUpazilasByDistrict(resolvedDistrict);
    const resolvedUpazila =
      u.upazila && availableUpazilas.includes(u.upazila)
        ? u.upazila
        : availableUpazilas[0] ?? "";

    setEditingUser(u);
    setEditName(u.name);
    setEditBloodGroup(u.bloodGroup || "");
    setEditDistrict(resolvedDistrict);
    setEditUpazila(resolvedUpazila);
    setEditRole(
      u.role === "admin"
        ? "admin"
        : u.role === "volunteer"
          ? "volunteer"
          : "donor"
    );
    setEditStatus(u.status === "blocked" ? "blocked" : "active");
  };

  const handleEditDistrictChange = (nextDistrict: string | null) => {
    if (!nextDistrict) return;
    setEditDistrict(nextDistrict);
    setEditUpazila(getUpazilasByDistrict(nextDistrict)[0] ?? "");
  };

  const handleSaveEdit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingUser) return;

    const trimmedName = editName.trim();
    if (trimmedName.length < 2) {
      notify.warning("Name must be at least 2 characters.");
      return;
    }

    setSavingEdit(true);
    try {
      await updateUserByAdmin(editingUser.id, {
        name: trimmedName,
        bloodGroup: editBloodGroup,
        district: editDistrict,
        upazila: editUpazila,
        role: editRole,
        status: editStatus,
      });
      await refreshList();
      setEditingUser(null);
      notify.success(`${trimmedName} updated successfully.`);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to update user."
      );
    } finally {
      setSavingEdit(false);
    }
  };

  const handleStatusChange = async (
    targetUser: UserProfile,
    nextStatus: "active" | "blocked"
  ) => {
    setBusyId(targetUser.id);
    try {
      await updateUserStatus(targetUser.id, nextStatus);
      await refreshList();
      notify.success(
        nextStatus === "blocked"
          ? `${targetUser.name} has been blocked.`
          : `${targetUser.name} has been unblocked.`
      );
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to update user status."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleRoleChange = async (
    targetUser: UserProfile,
    nextRole: "donor" | "volunteer" | "admin"
  ) => {
    setBusyId(targetUser.id);
    try {
      await updateUserRole(targetUser.id, nextRole);
      await refreshList();
      notify.success(`${targetUser.name} is now ${nextRole}.`);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to update user role."
      );
    } finally {
      setBusyId(null);
    }
  };

  const items = result?.items ?? [];
  const totalPages = result?.totalPages ?? 1;
  const counts = result?.counts ?? { all: 0, active: 0, blocked: 0 };
  const editUpazilas = getUpazilasByDistrict(editDistrict);

  const filterTabs: { value: StatusFilter; label: string; count: number }[] = [
    { value: "all", label: "All", count: counts.all },
    { value: "active", label: "Active", count: counts.active },
    { value: "blocked", label: "Blocked", count: counts.blocked },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-6"
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
          All Users Management
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Filter users by status, edit any user&apos;s details, block or unblock
          accounts, and assign or demote Donor, Volunteer, or Admin roles.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-paper p-4">
        <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => {
            const active = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => handleFilterChange(tab.value)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-thread/40 bg-thread-soft text-thread-ink"
                    : "border-line bg-surface text-ink-muted hover:text-ink"
                )}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => {
                setLoading(true);
                setSearchInput(e.target.value);
              }}
              placeholder="Search by name or email..."
              aria-label="Search users by name or email"
              className="h-9 w-56 rounded-lg border border-line bg-surface pr-8 pl-8 text-xs text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none sm:w-64"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setSearchInput("");
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-ink-muted hover:text-ink"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <span className="font-mono text-xs text-ink-muted tabular-nums">
            Showing {items.length} of {result?.total ?? 0}
          </span>
        </div>
      </div>

      {/* Users Table */}
      {loading ? (
        <RequestsTableSkeleton />
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-line bg-paper p-10 text-center">
          <Users className="size-8 text-ink-muted" aria-hidden="true" />
          <h2 className="text-base font-semibold text-ink">No users found</h2>
          <p className="text-sm text-ink-muted">
            No accounts match the selected filter.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Mobile User Cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {items.map((u) => {
              const isBusy = busyId === u.id;
              const isBlocked = u.status === "blocked";
              const isDonor = u.role === "donor" || u.role === "user";

              return (
                <article
                  key={u.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-line bg-paper p-4"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <UserAvatar user={u} size="md" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {u.name}
                      </p>
                      <p className="truncate font-mono text-xs text-ink-muted">
                        {u.email}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <Badge
                          variant={u.role === "admin" ? "default" : "secondary"}
                          className="text-[11px] capitalize"
                        >
                          {u.role}
                        </Badge>
                        <span
                          className={cn(
                            "inline-flex rounded-[4px] border px-2 py-0.5 text-xs font-medium",
                            isBlocked
                              ? "border-thread/30 bg-thread-soft text-thread-ink"
                              : "border-success/30 bg-success/10 text-success"
                          )}
                        >
                          {u.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger
                      disabled={isBusy}
                      aria-label={`Manage ${u.name}`}
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-ink-muted hover:border-ink hover:text-ink disabled:opacity-50"
                    >
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-52">
                      <DropdownMenuItem onClick={() => openEditModal(u)}>
                        <Pencil
                          className="size-4 text-ink-muted"
                          aria-hidden="true"
                        />
                        Edit User
                      </DropdownMenuItem>
                      {isBlocked ? (
                        <DropdownMenuItem
                          onClick={() => handleStatusChange(u, "active")}
                        >
                          <UserCheck
                            className="size-4 text-success"
                            aria-hidden="true"
                          />
                          Unblock User
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => handleStatusChange(u, "blocked")}
                        >
                          <UserX className="size-4" aria-hidden="true" />
                          Block User
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      {!isDonor && (
                        <DropdownMenuItem
                          onClick={() => handleRoleChange(u, "donor")}
                        >
                          <UserIcon
                            className="size-4 text-ink-muted"
                            aria-hidden="true"
                          />
                          Make Donor (User)
                        </DropdownMenuItem>
                      )}
                      {u.role !== "volunteer" && (
                        <DropdownMenuItem
                          onClick={() => handleRoleChange(u, "volunteer")}
                        >
                          <Shield
                            className="size-4 text-ink-muted"
                            aria-hidden="true"
                          />
                          Make Volunteer
                        </DropdownMenuItem>
                      )}
                      {u.role !== "admin" && (
                        <DropdownMenuItem
                          onClick={() => handleRoleChange(u, "admin")}
                        >
                          <ShieldCheck
                            className="size-4 text-thread"
                            aria-hidden="true"
                          />
                          Make Admin
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </article>
              );
            })}
          </div>

          {/* Desktop Table */}
          <div className="hidden flex-col overflow-hidden rounded-lg border border-line bg-paper md:flex">
            <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-surface">
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    User
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Email
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Role
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Status
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {items.map((u) => {
                  const isBusy = busyId === u.id;
                  const isBlocked = u.status === "blocked";
                  const isDonor = u.role === "donor" || u.role === "user";

                  return (
                    <tr key={u.id} className="hover:bg-surface/60">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <UserAvatar user={u} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-ink">
                              {u.name}
                            </p>
                            {u.bloodGroup && (
                              <span className="mt-0.5 inline-block rounded border border-thread/30 bg-thread-soft px-1.5 py-0 font-mono text-[10px] font-semibold text-thread-ink">
                                {u.bloodGroup}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-ink-muted">
                        {u.email}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
                            u.role === "admin" &&
                              "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
                            u.role === "volunteer" &&
                              "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
                            u.role !== "admin" &&
                              u.role !== "volunteer" &&
                              "border-line bg-surface text-ink"
                          )}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
                            isBlocked
                              ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                              : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          )}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5 whitespace-nowrap">
                          {isBlocked && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStatusChange(u, "active")}
                              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-emerald-600 px-3 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 disabled:opacity-50"
                            >
                              <UserCheck className="size-3.5" aria-hidden="true" />
                              Unblock
                            </button>
                          )}

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => openEditModal(u)}
                            title="Edit user"
                            aria-label={`Edit ${u.name}`}
                            className="inline-flex size-8 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-50"
                          >
                            <Pencil className="size-4" aria-hidden="true" />
                          </button>

                          <DropdownMenu>
                            <DropdownMenuTrigger
                              disabled={isBusy}
                              aria-label={`Manage ${u.name}`}
                              className="inline-flex size-8 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-50"
                            >
                              <MoreVertical className="size-4" aria-hidden="true" />
                            </DropdownMenuTrigger>

                          <DropdownMenuContent align="end" className="w-52">
                            <DropdownMenuItem onClick={() => openEditModal(u)}>
                              <Pencil
                                className="size-4 text-ink-muted"
                                aria-hidden="true"
                              />
                              Edit User
                            </DropdownMenuItem>

                            {isBlocked ? (
                              <DropdownMenuItem
                                onClick={() => handleStatusChange(u, "active")}
                              >
                                <UserCheck
                                  className="size-4 text-success"
                                  aria-hidden="true"
                                />
                                Unblock User
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={() => handleStatusChange(u, "blocked")}
                              >
                                <UserX className="size-4" aria-hidden="true" />
                                Block User
                              </DropdownMenuItem>
                            )}

                            <DropdownMenuSeparator />

                            {!isDonor && (
                              <DropdownMenuItem
                                onClick={() => handleRoleChange(u, "donor")}
                              >
                                <UserIcon
                                  className="size-4 text-ink-muted"
                                  aria-hidden="true"
                                />
                                Make Donor (User)
                              </DropdownMenuItem>
                            )}

                            {u.role !== "volunteer" && (
                              <DropdownMenuItem
                                onClick={() => handleRoleChange(u, "volunteer")}
                              >
                                <Shield
                                  className="size-4 text-ink-muted"
                                  aria-hidden="true"
                                />
                                Make Volunteer
                              </DropdownMenuItem>
                            )}

                            {u.role !== "admin" && (
                              <DropdownMenuItem
                                onClick={() => handleRoleChange(u, "admin")}
                              >
                                <ShieldCheck
                                  className="size-4 text-thread"
                                  aria-hidden="true"
                                />
                                Make Admin
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          </div>

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-paper px-4 py-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => handlePageChange(Math.max(1, page - 1))}
                className="h-8 rounded-[4px] border border-line bg-paper px-3 text-xs font-medium text-ink hover:border-ink disabled:pointer-events-none disabled:opacity-50"
              >
                Previous
              </button>

              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const num = idx + 1;
                  const current = num === page;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handlePageChange(num)}
                      className={cn(
                        "h-8 min-w-8 rounded-[4px] border px-2.5 font-mono text-xs font-medium tabular-nums transition-colors",
                        current
                          ? "border-thread bg-thread text-on-thread"
                          : "border-line bg-paper text-ink hover:border-ink"
                      )}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                className="h-8 rounded-[4px] border border-line bg-paper px-3 text-xs font-medium text-ink hover:border-ink disabled:pointer-events-none disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Admin Edit Any User Modal */}
      {editingUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
          onClick={() => setEditingUser(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-edit-user-title"
            className="flex w-full max-w-lg flex-col gap-4 rounded-xl border border-line bg-paper p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="admin-edit-user-title"
                  className="text-lg font-semibold text-ink"
                >
                  Edit User: {editingUser.name}
                </h2>
                <p className="text-xs text-ink-muted">{editingUser.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                aria-label="Close modal"
                className="inline-flex size-8 items-center justify-center rounded-md text-ink-muted hover:bg-surface hover:text-ink"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-ink">Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="h-10 rounded-md border border-line bg-surface px-3 text-sm text-ink focus:border-ink focus:bg-paper focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-ink">
                  Blood Group
                </label>
                <Select
                  value={editBloodGroup}
                  onValueChange={(val) => setEditBloodGroup(val ?? "")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select group" />
                  </SelectTrigger>
                  <SelectContent>
                    {bloodGroups.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-ink">District</label>
                <Select
                  value={editDistrict}
                  onValueChange={handleEditDistrictChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select district" />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-ink">Upazila</label>
                <Select
                  value={editUpazila}
                  onValueChange={(val) => val && setEditUpazila(val)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select upazila" />
                  </SelectTrigger>
                  <SelectContent>
                    {editUpazilas.map((u) => (
                      <SelectItem key={u} value={u}>
                        {u}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-ink">Role</label>
                <Select
                  value={editRole}
                  onValueChange={(val) => {
                    if (val === "donor" || val === "volunteer" || val === "admin") {
                      setEditRole(val);
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="donor">Donor (User)</SelectItem>
                    <SelectItem value="volunteer">Volunteer</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-ink">Status</label>
                <Select
                  value={editStatus}
                  onValueChange={(val) => {
                    if (val === "active" || val === "blocked") {
                      setEditStatus(val);
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="blocked">Blocked</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="h-9 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="inline-flex h-9 items-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread hover:bg-thread-deep disabled:opacity-60"
              >
                {savingEdit && (
                  <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                )}
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </motion.div>
  );
}
