import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  ghlBannerToneStyles,
  ghlStatusBanners,
} from "@/data/employee-ghl-banners";

export function GhlStatusBannersView() {
  return (
    <>
      <TopBar page="GHL Status" />
      <PageHeading title="GHL Status Banners" />

      <div className="flex flex-col gap-2.5 pb-2">
        {ghlStatusBanners.map((banner) => {
          const tone = ghlBannerToneStyles[banner.tone];
          return (
            <section
              key={banner.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-[4px] border px-5 py-4 ${tone.shell}`}
            >
              <div className="min-w-0 flex-1">
                <h2 className={`text-[14px] font-bold ${tone.title}`}>
                  {banner.title}
                </h2>
                <p className={`mt-1 text-[12.5px] leading-relaxed ${tone.body}`}>
                  {banner.body}
                </p>
              </div>

              {banner.action ? (
                banner.action.href ? (
                  <Link
                    href={banner.action.href}
                    className={
                      banner.action.variant === "outline"
                        ? "inline-flex h-9 shrink-0 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                        : "inline-flex h-9 shrink-0 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
                    }
                  >
                    {banner.action.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className={
                      banner.action.variant === "outline"
                        ? "inline-flex h-9 shrink-0 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                        : "inline-flex h-9 shrink-0 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
                    }
                  >
                    {banner.action.label}
                  </button>
                )
              ) : null}
            </section>
          );
        })}
      </div>
    </>
  );
}
