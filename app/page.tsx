import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { ClosingTiles } from "@/components/ui/closing-tiles-sphere";
import { getPhoneHref, siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="relative h-svh min-h-[560px] w-full overflow-hidden bg-[#050505] text-white">
      {/* Top brand & status header */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-[4] flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6">
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-black/60 px-3.5 py-2 backdrop-blur-md shadow-lg">
          <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1">
            <img
              src="/logo.png"
              alt={siteConfig.brandName}
              className="size-full object-contain"
            />
          </div>
          <div className="pr-1">
            <p className="text-sm font-semibold leading-tight tracking-tight text-white">
              {siteConfig.brandName}
            </p>
            <p className="hidden text-[11px] leading-tight text-white/65 sm:block">
              {siteConfig.tagline}
            </p>
          </div>
        </div>

        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-black/60 px-3.5 py-2 text-xs font-medium text-amber-200 backdrop-blur-md">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-amber-400" />
          </span>
          <span>{siteConfig.statusText}</span>
        </div>
      </header>

      {/* Interactive 3D sphere + main Open Demat Account CTA */}
      <ClosingTiles
        title={siteConfig.subTagline}
        ctaLabel="Open Demat Account"
        ctaSub="Paperless Demat & Trading"
        href={siteConfig.dematAccountUrl}
        avatar={
          <img
            src="/logo.png"
            alt={siteConfig.brandName}
            className="size-full bg-white object-contain p-1.5"
          />
        }
        ctaIcon={
          <ArrowUpRight
            className="size-[0.85em] flex-none text-[#101013]"
            aria-hidden="true"
          />
        }
        speed={1.3}
        boost={2.5}
        rows={10}
        fov={47}
        fill={0.9}
        background="#050505"
        height="100%"
      />

      {/* Bottom contact bar: single address + single phone number */}
      <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] flex justify-center px-4 pb-4 sm:px-8 sm:pb-6">
        <div className="pointer-events-auto flex w-full max-w-3xl flex-col items-center justify-between gap-2.5 rounded-2xl border border-white/15 bg-black/65 px-5 py-3 backdrop-blur-md shadow-2xl sm:flex-row sm:gap-5 sm:rounded-full sm:px-7">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <MapPin
              className="size-4 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <span className="text-xs leading-snug text-white/85 sm:text-[13px]">
              {siteConfig.address}
            </span>
          </div>

          <span
            className="hidden h-4 w-px shrink-0 bg-white/15 sm:block"
            aria-hidden="true"
          />

          <a
            href={getPhoneHref(siteConfig.phone)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 sm:text-[13px]"
          >
            <Phone className="size-3.5 text-emerald-400" aria-hidden="true" />
            <span>{siteConfig.phone}</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
