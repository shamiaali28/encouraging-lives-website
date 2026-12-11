import Image from 'next/image';
import Link from 'next/link';
import { brandContent } from '../content';

/** Logo mark and name, linking back to the top of the page. */
export const Lockup = () => (
  <Link className="lockup" href="/" aria-label={brandContent.homeLabel}>
    <Image src={brandContent.markLight} alt="" priority />
    <span>
      {brandContent.name}
      <small>{brandContent.suffix}</small>
    </span>
  </Link>
);
