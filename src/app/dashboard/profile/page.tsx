"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Save, X } from "lucide-react";
import { motion } from "motion/react";
import { AvatarUpload } from "@/components/auth/AvatarUpload";
import { ProfileSkeleton } from "@/components/dashboard/ProfileSkeleton";
import { UserAvatar } from "@/components/layout/UserMenu";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getMyProfile,
  updateMyProfile,
  type UserProfile,
} from "@/lib/api/users";
import { authClient } from "@/lib/auth-client";
import { districts, getUpazilasByDistrict } from "@/lib/geo/bangladesh";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

const baseInputClass =
  "h-10 w-full rounded-md border border-line px-3 text-sm transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";

export default function DashboardProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [phone, setPhone] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState(districts[0]);
  const [upazila, setUpazila] = useState(
    () => getUpazilasByDistrict(districts[0])[0] ?? ""
  );

  const syncForm = (data: UserProfile) => {
    const resolvedDistrict =
      data.district && districts.includes(data.district)
        ? data.district
        : districts[0];
    const availableUpazilas = getUpazilasByDistrict(resolvedDistrict);
    const resolvedUpazila =
      data.upazila && availableUpazilas.includes(data.upazila)
        ? data.upazila
        : availableUpazilas[0] ?? "";

    setName(data.name);
    setImage(data.image);
    setPhone(data.phone ?? "");
    setBloodGroup(data.bloodGroup);
    setDistrict(resolvedDistrict);
    setUpazila(resolvedUpazila);
  };

  useEffect(() => {
    let cancelled = false;

    getMyProfile()
      .then((data) => {
        if (!cancelled) {
          setProfile(data);
          syncForm(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          notify.error(
            err instanceof Error ? err.message : "Failed to load profile."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading || !profile) {
    return <ProfileSkeleton />;
  }

  const upazilas = getUpazilasByDistrict(district);

  const handleDistrictChange = (nextDistrict: string | null) => {
    if (!nextDistrict) return;
    setDistrict(nextDistrict);
    setUpazila(getUpazilasByDistrict(nextDistrict)[0] ?? "");
  };

  const handleCancel = () => {
    syncForm(profile);
    setIsEditing(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    if (trimmedName.length < 2 || !bloodGroup || !district || !upazila) {
      notify.warning("Please complete your name, blood group, and location.");
      return;
    }

    setSaving(true);
    try {
      const updated = await updateMyProfile({
        name: trimmedName,
        image: image || undefined,
        phone: phone.trim(),
        bloodGroup,
        district,
        upazila,
      });

      setProfile(updated);
      syncForm(updated);
      setIsEditing(false);
      await authClient.getSession();
      router.refresh();
      notify.success("Profile updated successfully.");
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Could not update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex max-w-3xl flex-col gap-6"
    >
      {/* Header + Edit Button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
            Profile
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            {isEditing
              ? "Update your donor profile details. Email remains locked."
              : "View your donor information. Click Edit to make changes."}
          </p>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex h-9 items-center gap-2 rounded-md bg-ink px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            Edit
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 rounded-lg border border-line bg-paper p-6"
        noValidate
      >
        {/* Avatar & Summary Row */}
        <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="shrink-0 rounded-full ring-2 ring-thread/40">
              <UserAvatar
                user={{
                  name: name || profile.name,
                  email: profile.email,
                  image: image || profile.image,
                }}
                size="md"
              />
            </div>
            <div>
              <p className="text-base font-semibold text-ink">{profile.name}</p>
              <p className="text-xs text-ink-muted">{profile.email}</p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <Badge variant="secondary" className="text-[10px] capitalize">
                  {profile.role}
                </Badge>
                {profile.bloodGroup && (
                  <Badge className="font-mono text-[10px]">
                    {profile.bloodGroup}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        {isEditing && <AvatarUpload value={image} onChange={setImage} />}

        {/* Name, Email & Phone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="profile-name"
              className="text-xs font-medium text-ink"
            >
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              disabled={!isEditing}
              onChange={(e) => setName(e.target.value)}
              className={`${baseInputClass} ${
                isEditing
                  ? "bg-surface text-ink"
                  : "cursor-not-allowed bg-surface/60 text-ink-muted"
              }`}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="profile-phone"
              className="text-xs font-medium text-ink"
            >
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="tel"
              placeholder="+880 1711-000000"
              value={phone}
              disabled={!isEditing}
              onChange={(e) => setPhone(e.target.value)}
              className={`${baseInputClass} ${
                isEditing
                  ? "bg-surface text-ink"
                  : "cursor-not-allowed bg-surface/60 text-ink-muted"
              }`}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="profile-email"
              className="text-xs font-medium text-ink"
            >
              Email (Non-editable)
            </label>
            <input
              id="profile-email"
              type="email"
              value={profile.email}
              disabled
              className={`${baseInputClass} cursor-not-allowed bg-surface/60 text-ink-muted`}
            />
          </div>
        </div>

        {/* Blood Group, District & Upazila */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="profile-blood"
              className="text-xs font-medium text-ink"
            >
              Blood Group
            </label>
            <Select
              value={bloodGroup}
              disabled={!isEditing}
              onValueChange={(val) => setBloodGroup(val ?? "")}
            >
              <SelectTrigger id="profile-blood">
                <SelectValue placeholder="Select group" />
              </SelectTrigger>
              <SelectContent>
                {bloodGroups.map((group) => (
                  <SelectItem key={group} value={group}>
                    {group}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="profile-district"
              className="text-xs font-medium text-ink"
            >
              District
            </label>
            <Select
              value={district}
              disabled={!isEditing}
              onValueChange={handleDistrictChange}
            >
              <SelectTrigger id="profile-district">
                <SelectValue placeholder="Select district" />
              </SelectTrigger>
              <SelectContent>
                {districts.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="profile-upazila"
              className="text-xs font-medium text-ink"
            >
              Upazila
            </label>
            <Select
              value={upazila}
              disabled={!isEditing}
              onValueChange={(val) => val && setUpazila(val)}
            >
              <SelectTrigger id="profile-upazila">
                <SelectValue placeholder="Select upazila" />
              </SelectTrigger>
              <SelectContent>
                {upazilas.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Save / Cancel Row */}
        {isEditing && (
          <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper disabled:opacity-50"
            >
              <X className="size-4" aria-hidden="true" />
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="size-4" aria-hidden="true" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        )}
      </form>
    </motion.div>
  );
}
