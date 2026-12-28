import { type ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'blue' | 'outline';
  className?: string;
}

const badgeVariants = {
  default: 'bg-[#F0F5FF] text-[#0047FF] border border-[#C7D7FF]',
  blue: 'bg-[#F0F5FF] text-[#0047FF] border border-[#C7D7FF]',
  outline: 'bg-white text-[#0A0A0A] border border-[#E5E7EB]',
};

export default function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-medium tracking-wider uppercase rounded-[4px] ${badgeVariants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
