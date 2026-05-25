import Image from 'next/image';

/** Full-color logo on light backgrounds (fulcrumapp.com header) */
const LOGO_SRC =
  'https://www.fulcrumapp.com/wp-content/uploads/2022/09/favicon-150x150.png';

export function FulcrumLogo({
  className = 'h-9 w-auto',
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Fulcrum"
      width={160}
      height={40}
      className={className}
      priority={priority}
    />
  );
}
