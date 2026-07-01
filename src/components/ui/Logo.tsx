import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const LOGO_SRC = '/logo.jpeg';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
  linkToHome?: boolean;
}

const sizes = {
  sm: 'h-12',
  md: 'h-16',
  lg: 'h-20',
};

export function Logo({ size = 'md', showText = false, className, linkToHome = true }: LogoProps) {
  const img = (
    <img
      src={LOGO_SRC}
      alt="AR Event & Celebrity Management"
      className={cn(sizes[size], 'w-auto object-contain', className)}
    />
  );

  const content = showText ? (
    <div className="flex items-center gap-2.5">
      {img}
      <div className="flex flex-col">
        <span className="text-sm font-serif font-bold tracking-tight gold-gradient leading-none">AR EVENTS</span>
        <span className="text-[8px] uppercase tracking-[0.3em] font-medium text-white/35 mt-0.5">Event & Celebrity</span>
      </div>
    </div>
  ) : img;

  if (linkToHome) {
    return (
      <Link to="/" className="shrink-0 hover:opacity-90 transition-opacity">
        {content}
      </Link>
    );
  }

  return <div className="shrink-0">{content}</div>;
}
