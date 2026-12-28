import Link from 'next/link';
import { type ComponentPropsWithoutRef } from 'react';

type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonAsButton extends ComponentPropsWithoutRef<'button'> {
  size?: ButtonSize;
  href?: undefined;
}

interface ButtonAsLink extends ComponentPropsWithoutRef<typeof Link> {
  size?: ButtonSize;
  href: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[13.5px]',
  md: 'px-5 py-2.5 text-[14.5px]',
  lg: 'px-6 py-3.5 text-[15px]',
};

export default function Button(props: ButtonProps) {
  const { size = 'md', className = '', children } = props;

  const base =
    'inline-flex items-center justify-center gap-2 font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF] whitespace-nowrap cursor-pointer';
  const styles = `${base} ${sizeStyles[size]} ${className}`;

  if (props.href !== undefined) {
    const { size: _s, className: _c, children: _ch, ...linkProps } = props as ButtonAsLink;
    return (
      <Link className={styles} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { size: _s, className: _c, children: _ch, href: _h, ...buttonProps } = props as ButtonAsButton & { href?: undefined };
  return (
    <button className={styles} {...buttonProps}>
      {children}
    </button>
  );
}
