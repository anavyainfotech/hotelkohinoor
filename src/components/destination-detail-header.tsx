import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ParallaxHeroImage } from "@/components/parallax-hero-image";

type DestinationDetailHeaderProps = {
  image: string;
  imageAlt: string;
  category: string;
  title: string;
  intro: string;
  details: ReadonlyArray<readonly [label: string, value: string]>;
};

export function DestinationDetailHeader({ image, imageAlt, category, title, intro, details }: DestinationDetailHeaderProps) {
  return (
    <>
      <div className="relative h-[clamp(25rem,76svh,50rem)] w-full overflow-hidden bg-brand">
        <ParallaxHeroImage src={image} alt={imageAlt} fetchPriority="high" loading="eager" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/60 to-transparent to-35%" />
      </div>

      <section aria-labelledby="destination-title" className="bg-background">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-[clamp(2.5rem,5.5vw,6rem)] sm:px-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,7rem)] lg:px-8 2xl:max-w-8xl">
          <div className="min-w-0">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-brand">{category}</p>
            <h1 id="destination-title" className="text-3xl font-medium leading-tight tracking-tight text-brand sm:text-4xl xl:text-5xl">{title}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground sm:text-base xl:text-lg">{intro}</p>
            <Link href="/destinations" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand underline underline-offset-4 hover:text-brand-hover">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to All Destinations
            </Link>
          </div>

          <section aria-labelledby="visit-details-title">
            <h2 id="visit-details-title" className="mb-3 text-xs font-medium uppercase tracking-wider text-neutral-600">Visit details</h2>
            <dl>
              {details.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start gap-3 border-t border-neutral-500/50 py-3 text-sm leading-relaxed text-foreground sm:py-3.5 sm:text-base">
                  <dt>{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </section>
    </>
  );
}
