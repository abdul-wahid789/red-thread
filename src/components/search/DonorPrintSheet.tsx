import type { PublicDonor } from "@/lib/api/donors";

interface DonorPrintSheetProps {
  donors: PublicDonor[];
  bloodGroup: string;
  district: string;
  upazila: string;
  generatedAt: string;
  docRef: string;
}

export function DonorPrintSheet({
  donors,
  bloodGroup,
  district,
  upazila,
  generatedAt,
  docRef,
}: DonorPrintSheetProps) {
  const districtScope = district
    ? upazila
      ? `${district}, ${upazila}`
      : district
    : "All Districts";

  return (
    <section
      aria-label="Printable Donor Directory"
      className="hidden bg-white text-[#0F172A] print:block"
    >
      <div className="border-t-4 border-[#DC2626] p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="RedThread"
                className="h-6 w-auto object-contain"
              />
              <span className="text-base font-semibold tracking-[-0.02em] text-[#0F172A]">
                RedThread
              </span>
              <span className="rounded bg-[#FEF2F2] px-2 py-0.5 text-[11px] font-medium text-[#7F1D1D]">
                Official Directory
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#0F172A]">
              Verified Blood Donor Directory
            </h1>
            <p className="mt-1 text-xs text-[#475569]">
              Print-ready clinical roster of active, recovery-eligible blood
              donors.
            </p>
          </div>

          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-right">
            <p className="text-[10px] font-medium tracking-wider text-[#475569] uppercase">
              Document Reference
            </p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#0F172A]">
              {docRef}
            </p>
            <p className="mt-1 text-[11px] text-[#475569]">
              Generated: {generatedAt}
            </p>
          </div>
        </div>

        {/* 4-Column Summary Strip */}
        <div className="grid grid-cols-4 divide-x divide-[#E2E8F0] border-b border-[#E2E8F0] py-3.5">
          <div className="pr-3">
            <p className="text-[11px] text-[#475569]">Listed Donors</p>
            <p className="mt-0.5 font-mono text-base font-semibold text-[#0F172A] tabular-nums">
              {donors.length}
            </p>
          </div>
          <div className="px-3">
            <p className="text-[11px] text-[#475569]">Blood Scope</p>
            <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
              {bloodGroup || "All Groups"}
            </p>
          </div>
          <div className="px-3">
            <p className="text-[11px] text-[#475569]">District Scope</p>
            <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
              {districtScope}
            </p>
          </div>
          <div className="pl-3">
            <p className="text-[11px] text-[#475569]">Recovery Rule</p>
            <p className="mt-0.5 text-sm font-semibold text-[#047857]">
              90-Day Verified
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="mt-5 overflow-hidden rounded-lg border border-[#E2E8F0]">
          <table className="w-full border-collapse text-left">
            <thead className="bg-[#F8FAFC] [display:table-header-group]">
              <tr className="border-b border-[#E2E8F0]">
                <th className="px-3 py-2.5 text-[10px] font-semibold tracking-wider text-[#475569] uppercase">
                  #
                </th>
                <th className="px-3 py-2.5 text-[10px] font-semibold tracking-wider text-[#475569] uppercase">
                  Donor Name
                </th>
                <th className="px-3 py-2.5 text-[10px] font-semibold tracking-wider text-[#475569] uppercase">
                  Blood
                </th>
                <th className="px-3 py-2.5 text-[10px] font-semibold tracking-wider text-[#475569] uppercase">
                  District &amp; Upazila
                </th>
                <th className="px-3 py-2.5 text-[10px] font-semibold tracking-wider text-[#475569] uppercase">
                  Dispatch Contact
                </th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold tracking-wider text-[#475569] uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {donors.map((donor, idx) => (
                <tr key={donor.id} className="break-inside-avoid">
                  <td className="px-3 py-2.5 font-mono text-xs text-[#475569] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs font-semibold text-[#0F172A]">
                      {donor.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#475569]">
                      DN-{donor.id.slice(-4).toUpperCase()}
                    </p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="inline-flex rounded border border-[#FECACA] bg-[#FEF2F2] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#7F1D1D]">
                      {donor.bloodGroup || "—"}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-[#0F172A]">
                    {donor.district || "Bangladesh"}
                    {donor.upazila ? `, ${donor.upazila}` : ""}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-xs font-medium text-[#0F172A] tabular-nums">
                    {donor.phone || "Not provided"}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <span className="inline-flex rounded bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-medium text-[#047857]">
                      Eligible
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-[11px] text-[#475569]">
          <div>
            <p className="font-medium text-[#0F172A]">
              RedThread Blood Dispatch Network · Connected by kindness. Bound by
              life.
            </p>
            <p className="mt-0.5">
              Confidentiality Notice: For authorized hospital &amp; volunteer
              blood coordination only.
            </p>
          </div>
          <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] font-medium text-[#0F172A]">
            A4 · Ready
          </span>
        </div>
      </div>
    </section>
  );
}
