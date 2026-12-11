import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/constants/site.constants';

export const dynamic = 'force-static';

// While the site is a preview, ask search engines to stay away.
const robots = (): MetadataRoute.Robots =>
  SITE.indexable
    ? { rules: { userAgent: '*', allow: '/' } }
    : { rules: { userAgent: '*', disallow: '/' } };

export default robots;
