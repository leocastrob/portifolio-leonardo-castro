import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

interface BaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

const variantClasses = {
  primary: 'bg-signal text-ink hover:bg-signal-strong hover:shadow-lg hover:shadow-signal/20',
  secondary: 'border border-ink-line text-paper hover:border-signal hover:text-signal-strong',
};

const baseClasses =
  'group inline-flex items-center gap-2 rounded-sm px-5 py-2.5 font-body font-medium text-sm transition-all duration-150 active:scale-95';

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };

export default function Button(props: ButtonAsButton | ButtonAsAnchor) {
  const { children, variant = 'primary', className, ...rest } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className ?? ''}`;

  if (props.as === 'a') {
    const anchorRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
