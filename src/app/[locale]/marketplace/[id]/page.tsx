import { ArrowLeft, BadgeCheck, Calculator, EyeOff, FileSearch, ImageOff, Landmark, MapPinned, TestTube2, type LucideIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { DisclaimerPanel } from '@/components/layout/DisclaimerPanel';
import { ListingMap } from '@/components/map/ListingMap';
import { ContactSeller } from '@/components/marketplace/ContactSeller';
import { VerificationBadge } from '@/components/marketplace/VerificationBadge';
import { ReportButton } from '@/components/record/ReportButton';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getCurrentUser } from '@/lib/auth';
import { districtLabel, tehsilLabel } from '@/lib/data/districts';
import { listingImageUrl, verificationStatus } from '@/lib/listing-utils';
import { getListing, getListingPrivate, getSellerContact } from '@/lib/marketplace';
import { getLandRecord } from '@/lib/record';
import { pageMetadata } from '@/lib/seo';
import { cn, formatPrice } from '@/lib/utils';

type Props = { params: Promise<{ locale: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const found = await getListing(id);
  if (!found) return { title: '404', robots: { index: false } };

  const { listing } = found;
  const description = (listing.description ?? '').slice(0, 155) || listing.title;
  return pageMetadata({
    locale,
    path: `/marketplace/${id}`,
    title: listing.title,
    description,
    // Keep user-generated marketplace listings out of search until the
    // marketplace has sustained, moderated inventory and editorial oversight.
    noindex: true,
  });
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-6 border-b py-3 last:border-b-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}

export default async function ListingPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale as Locale);

  const found = await getListing(id);
  if (!found) notFound();
  const { listing, mode } = found;

  const t = await getTranslations('Marketplace.detail');
  const card = await getTranslations('Marketplace.card');
  const land = await getTranslations('LandTypes');
  const units = await getTranslations('Units');
  const statuses = await getTranslations('ListingStatus');

  const user = await getCurrentUser();
  const contact = user ? await getSellerContact(id) : null;
  // Exact pin and plot numbers are for logged-in visitors only. Everyone else gets the
  // offset position stored by the database.
  const priv = user ? await getListingPrivate(id) : null;
  const exactPin = priv?.latitude != null && priv?.longitude != null ? { lat: priv.latitude, lng: priv.longitude } : null;
  const approxPin =
    listing.public_latitude != null && listing.public_longitude != null
      ? { lat: listing.public_latitude, lng: listing.public_longitude }
      : null;
  const mapPin = exactPin ?? approxPin;
  const plotLocated = listing.location_source === 'plot';
  const hasPlot = Boolean(listing.gis_code && priv?.khasra);
  const linkClass =
    'flex h-full flex-col gap-1 rounded-xl border bg-background p-4 transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
  // Tools that let a buyer check the land themselves. Logged-out visitors get the tools without
  // the plot number, which stays private.
  const officialLinks: { key: 'plotMap' | 'plotMapGeneric' | 'record' | 'cost' | 'circle' | 'sameVillage' | 'bhunaksha'; href: string | { pathname: string; query: Record<string, string> }; icon: LucideIcon; external?: boolean }[] = [
    {
      key: hasPlot ? 'plotMap' : 'plotMapGeneric',
      href: hasPlot ? { pathname: '/map', query: { gis: listing.gis_code as string, plot: priv?.khasra as string } } : '/map',
      icon: MapPinned,
    },
    { key: 'record', href: '/search', icon: FileSearch },
    { key: 'cost', href: '/stamp-duty-calculator', icon: Calculator },
    { key: 'circle', href: '/circle-rate', icon: Landmark },
    ...(listing.gis_code ? [{ key: 'sameVillage' as const, href: { pathname: '/marketplace', query: { gis: listing.gis_code } }, icon: MapPinned }] : []),
    ...(hasPlot
      ? [{ key: 'bhunaksha' as const, href: `https://bhunakshahp.nic.in/plotreport/${listing.gis_code}/${encodeURIComponent(priv?.khasra as string)}`, icon: BadgeCheck, external: true }]
      : []),
  ];
  const linked = listing.land_record_id ? await getLandRecord(listing.land_record_id) : null;

  const intl = locale === 'hi' ? 'hi-IN' : 'en-IN';
  const number = new Intl.NumberFormat(intl, { maximumFractionDigits: 4 });
  const date = new Intl.DateTimeFormat(intl, { day: 'numeric', month: 'long', year: 'numeric' });
  const place = [
    listing.village,
    tehsilLabel(listing.district, listing.tehsil, locale),
    districtLabel(listing.district, locale),
  ].join(', ');
  const photos = listing.images.map(listingImageUrl);
  const status = verificationStatus(listing);

  return (
    <div className="container py-8 sm:py-12">
      <Link
        href="/marketplace"
        className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t('back')}
      </Link>

      {mode === 'demo' && (
        <p className="mt-4 flex items-start gap-2 rounded-md border border-notice-border bg-notice px-4 py-3 text-sm text-notice-foreground">
          <TestTube2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t('demoNotice')}
        </p>
      )}
      {listing.status !== 'active' && (
        <p className="mt-4 flex items-start gap-2 rounded-md border border-primary/20 bg-primary-soft px-4 py-3 text-sm text-primary">
          <EyeOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t('pendingNotice')}
        </p>
      )}

      <header className="mt-5 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <VerificationBadge status={status} />
          {plotLocated && (
            <Badge tone="success">
              <MapPinned className="size-3.5" aria-hidden="true" />
              {card('plotLocated')}
            </Badge>
          )}
        </div>
        <h1 className="mt-3 text-3xl sm:text-4xl">{listing.title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{place}</p>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
        <div className="min-w-0 space-y-10">
          {/* Photos */}
          {photos.length > 0 ? (
            <div className="space-y-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-secondary">
                <Image
                  src={photos[0]}
                  alt={t('photo', { number: 1, total: photos.length })}
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>
              {photos.length > 1 && (
                <ul className="grid grid-cols-3 gap-3">
                  {photos.slice(1).map((src, index) => (
                    <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-secondary">
                      <Image
                        src={src}
                        alt={t('photo', { number: index + 2, total: photos.length })}
                        fill
                        sizes="(min-width: 1024px) 20vw, 33vw"
                        className="object-cover"
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="flex aspect-[16/6] flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-muted-foreground">
              <ImageOff className="size-8" aria-hidden="true" />
              <p>{t('noPhotos')}</p>
            </div>
          )}

          {listing.description && (
            <section aria-labelledby="about-title">
              <h2 id="about-title" className="text-2xl">
                {t('about')}
              </h2>
              <p className="mt-3 whitespace-pre-line text-lg leading-relaxed [overflow-wrap:anywhere]">
                {listing.description}
              </p>
            </section>
          )}

          <section aria-labelledby="details-title">
            <h2 id="details-title" className="text-2xl">
