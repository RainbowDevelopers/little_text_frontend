import Logo from './Logo';

/* The label is read by screen readers only; on screen it is just the logo and spinner. */
export default function LogoLoader({ label = 'Loading...' }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-4">
      <div className="w-56 sm:w-72">
        <Logo animated />
      </div>
      <span
        aria-hidden="true"
        className="h-8 w-8 shrink-0 animate-spin rounded-full border-[3px] border-[#eb1f27]/25 border-t-[#eb1f27]"
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
