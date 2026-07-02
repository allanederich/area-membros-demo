const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight ' +
  'transition-colors duration-200 cursor-pointer focus-visible:outline-none ' +
  'focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:cursor-not-allowed';

const variants = {
  primary: 'bg-ink text-paper hover:bg-ink/90 disabled:bg-muted',
  breeze: 'bg-breeze text-paper hover:bg-breeze-deep disabled:bg-muted',
  cta: 'bg-cta text-paper hover:bg-cta-deep disabled:bg-muted shadow-sm shadow-cta/20',
  secondary: 'bg-mist text-ink hover:bg-line disabled:opacity-50',
  ghost: 'bg-transparent text-ink hover:bg-mist disabled:opacity-50',
  outline: 'bg-transparent text-ink border border-line hover:border-ink disabled:opacity-50',
};

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-12 px-6 text-base',
};

export default function Button({
  as: Tag = 'button', variant = 'primary', size = 'md', className = '', children, ...rest
}) {
  return (
    <Tag className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
