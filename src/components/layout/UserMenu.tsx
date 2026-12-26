"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Droplet,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut } from "@/lib/auth-client";

export interface NavUser {
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
  bloodGroup?: string | null;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function UserAvatar({
  user,
  size = "sm",
}: {
  user: NavUser;
  size?: "sm" | "md";
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const dimensions = size === "md" ? "size-10 text-xs" : "size-7 text-[11px]";
  const showImage = Boolean(user.image) && failedSrc !== user.image;

  if (showImage && user.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.image}
        alt={user.name}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(user.image ?? null)}
        className={`${dimensions} shrink-0 rounded-full border border-line object-cover`}
      />
    );
  }

  return (
    <span
      className={`${dimensions} inline-flex shrink-0 items-center justify-center rounded-full border border-line bg-thread-soft font-mono font-semibold text-thread-ink`}
    >
      {getInitials(user.name) || "RT"}
    </span>
  );
}

export function UserMenu({ user }: { user: NavUser }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      notify.success("You have been signed out.");
      router.push("/");
      router.refresh();
    } catch {
      notify.error("Could not sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hidden h-10 items-center gap-2 rounded-full border border-line bg-surface pr-3 pl-1.5 text-sm font-medium text-ink transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:inline-flex">
        <UserAvatar user={user} size="sm" />
        <span className="max-w-28 truncate">{user.name}</span>
        <ChevronDown className="size-3.5 text-ink-muted" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        {/* User summary */}
        <div className="flex items-center gap-3 px-2.5 py-2">
          <UserAvatar user={user} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink">
              {user.name}
            </p>
            <p className="truncate text-xs text-ink-muted">{user.email}</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              {user.bloodGroup && (
                <Badge className="font-mono text-[10px]">
                  {user.bloodGroup}
                </Badge>
              )}
              {user.role && (
                <Badge variant="secondary" className="text-[10px] capitalize">
                  {user.role}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => router.push("/dashboard")}>
            <LayoutDashboard className="size-4 text-ink-muted" aria-hidden="true" />
            Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push("/dashboard/profile")}>
            <UserIcon className="size-4 text-ink-muted" aria-hidden="true" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push("/blood-requests")}>
            <Droplet className="size-4 text-ink-muted" aria-hidden="true" />
            Donation Requests
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push("/funding")}>
            <HeartHandshake className="size-4 text-ink-muted" aria-hidden="true" />
            Funding
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          disabled={signingOut}
          onClick={handleSignOut}
        >
          <LogOut className="size-4" aria-hidden="true" />
          {signingOut ? "Signing out..." : "Log out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
