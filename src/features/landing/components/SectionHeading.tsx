import { cn } from '@/lib/utils';

interface SectionTagProps {
  children: React.ReactNode;
  tone?: 'day' | 'night';
  className?: string;
  style?: React.CSSProperties;
}

/** The small dot-and-label above each section title. */
export const SectionTag = ({
  children,
  tone = 'day',
  className,
  style,
}: SectionTagProps) => (
  <span
    className={cn('tag', tone === 'night' && 'night', className)}
    style={style}
  >
    <i />
    {children}
  </span>
);

interface SectionTitleProps {
  title: string;
  highlight: string;
  /** Put the highlight on its own line. */
  breakBefore?: boolean;
}

/** A section title with its coloured second half. */
export const SectionTitle = ({
  title,
  highlight,
  breakBefore,
}: SectionTitleProps) => (
  <h2 className="h2">
    {title}
    {breakBefore ? <br /> : ' '}
    <em>{highlight}</em>
  </h2>
);
