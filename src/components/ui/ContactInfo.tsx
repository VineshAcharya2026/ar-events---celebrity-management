import { Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT, contactTelHref, contactMailHref } from '@/src/lib/contact';
import { cn } from '@/src/lib/utils';

type Variant = 'inline' | 'stacked' | 'compact';

interface ContactInfoProps {
  variant?: Variant;
  className?: string;
  showAddress?: boolean;
}

const items = [
  {
    icon: Phone,
    label: 'Phone',
    value: CONTACT.phoneDisplay,
    href: contactTelHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT.email,
    href: contactMailHref,
  },
  {
    icon: MapPin,
    label: 'Office',
    value: CONTACT.address,
    href: undefined,
  },
] as const;

export function ContactInfo({ variant = 'stacked', className, showAddress = true }: ContactInfoProps) {
  const visible = showAddress ? items : items.filter((i) => i.label !== 'Office');

  if (variant === 'inline') {
    return (
      <div className={cn('flex flex-wrap gap-x-8 gap-y-3', className)}>
        {visible.map((item) => (
          <div key={item.label} className="flex flex-col min-w-0">
            <span className="text-[9px] uppercase tracking-widest text-white/30 font-semibold mb-0.5">{item.label}</span>
            {item.href ? (
              <a href={item.href} className="text-sm font-medium text-primary-gold hover:text-white transition-colors truncate">
                {item.value}
              </a>
            ) : (
              <span className="text-sm text-white/70">{item.value}</span>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <ul className={cn('space-y-4', className)}>
        {visible.map((item) => (
          <li key={item.label} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/8 flex items-center justify-center text-primary-gold shrink-0">
              <item.icon size={14} />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-wider text-white/25 font-semibold">{item.label}</p>
              {item.href ? (
                <a href={item.href} className="text-sm text-white/80 hover:text-primary-gold transition-colors truncate block">
                  {item.value}
                </a>
              ) : (
                <p className="text-sm text-white/70">{item.value}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={cn('space-y-5', className)}>
      {visible.map((item) => (
        <li key={item.label} className="flex gap-4 items-start group">
          <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/8 flex items-center justify-center text-primary-gold shrink-0 group-hover:border-primary-gold/30 transition-colors">
            <item.icon size={16} />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-wider text-white/30 font-semibold mb-0.5">{item.label}</p>
            {item.href ? (
              <a href={item.href} className="text-base text-primary-gold hover:text-white transition-colors">
                {item.value}
              </a>
            ) : (
              <p className="text-base text-white/70">{item.value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
