import { headers } from "next/headers";
import { SITE_CONFIG } from "@/lib/config";

export const dynamic = "force-dynamic";

interface GeoData {
  country: string;
  region: string;
  city: string;
  latitude: string;
  longitude: string;
}

function decode(value: string | null, fallback = "Unavailable"): string {
  if (!value) return fallback;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export default async function Page() {
  const h = await headers();

  const geo: GeoData = {
    country: decode(h.get("x-vercel-ip-country")),
    region: decode(h.get("x-vercel-ip-country-region")),
    city: decode(h.get("x-vercel-ip-city")),
    latitude: decode(h.get("x-vercel-ip-latitude")),
    longitude: decode(h.get("x-vercel-ip-longitude")),
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-navy-700 bg-navy-800/80 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <ShieldIcon />
          <h1 className="text-base font-semibold tracking-wide text-accent sm:text-lg">
            {SITE_CONFIG.headline}
          </h1>
        </div>
      </header>

      {/* Content */}
      <section className="mx-auto flex max-w-3xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12">
        {/* Editable text block */}
        <div className="whitespace-pre-line text-sm leading-relaxed text-slate-mid sm:text-base">
          {SITE_CONFIG.bodyText}
        </div>

        {/* Location card */}
        <div className="mt-8 rounded-md border border-navy-700 bg-navy-800 p-5 sm:mt-10 sm:p-6">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
            {SITE_CONFIG.locationSectionTitle}
          </h2>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm sm:gap-x-6">
            <Row label="Country" value={geo.country} />
            <Row label="Region" value={geo.region} />
            <Row label="City" value={geo.city} />
            <Row label="Latitude" value={geo.latitude} />
            <Row label="Longitude" value={geo.longitude} />
          </dl>

          <p className="mt-4 text-xs text-slate-mid">
            {SITE_CONFIG.sourceNote}
          </p>
        </div>

        {/* IP disclaimer */}
        <p className="mt-4 text-xs text-slate-mid">
          The location shown is approximate and derived solely from your IP
          address. No personal data is collected or stored.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-700 px-4 py-4 sm:px-6">
        <p className="mx-auto max-w-3xl text-center text-xs text-slate-mid">
          {SITE_CONFIG.footerDisclaimer}
        </p>
      </footer>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-slate-mid">{label}</dt>
      <dd className="font-mono text-slate-light">{value}</dd>
    </>
  );
}

function ShieldIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 shrink-0 text-accent"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 8v4M12 16h.01" />
    </svg>
  );
}
