export const siteConfig = {
  title: 'Center of Excellence',
  description:
    'Center of Excellence portal — assets, training, governance, and measurement.',
  portalEyebrow: 'FULCRUM CENTER OF EXCELLENCE',
  portalHeading: 'Center of Excellence',
  favicon:
    'https://www.fulcrumapp.com/wp-content/uploads/2022/09/favicon-150x150.png',
} as const;

/** Use as `metadata.title` — layout template adds the site name. */
export function pageTitle(segment: string) {
  return segment;
}
