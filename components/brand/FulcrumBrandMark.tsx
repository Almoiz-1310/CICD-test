import { siteConfig } from '@/lib/site';
import { FulcrumLogo } from '@/components/brand/FulcrumLogo';

export function FulcrumBrandMarkLabel({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  const headingClass =
    size === 'sm'
      ? 'mt-0.5 text-lg font-bold leading-tight text-[var(--fulcrum-deep-blue)] sm:text-xl'
      : 'mt-0.5 text-2xl font-bold leading-tight text-[var(--fulcrum-deep-blue)] sm:text-[1.75rem]';

  return (
    <div className="min-w-0 text-left">
      <p className="text-eyebrow leading-tight">{siteConfig.portalEyebrow}</p>
      <p className={headingClass}>{siteConfig.portalHeading}</p>
    </div>
  );
}

/** FulcrumLogo + stacked portal title (eyebrow + heading) */
export function FulcrumBrandMark({
  className = '',
  priority = false,
  logo,
  labelSize = 'lg',
}: {
  className?: string;
  priority?: boolean;
  logo?: React.ReactNode;
  labelSize?: 'lg' | 'sm';
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {logo ?? (
        <FulcrumLogo className="h-9 w-auto sm:h-10" priority={priority} />
      )}
      <FulcrumBrandMarkLabel size={labelSize} />
    </div>
  );
}
