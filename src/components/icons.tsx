import type { SVGProps } from "react";

function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

type Props = SVGProps<SVGSVGElement>;

export const SearchIcon = (p: Props) => (
  <Icon {...p}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M20.5 20.5l-5.4-5.400M8 10.5h5M10.5 8v5" /></Icon>
);
export const LaptopIcon = (p: Props) => (
  <Icon {...p}><rect x="4" y="5" width="16" height="11" rx="1.8" /><path d="M2.5 19.5h19M12 8l2.6 1v2c0 1.5-1.1 2.5-2.6 3-1.5-.5-2.6-1.5-2.6-3V9z" /></Icon>
);
export const PulseIcon = (p: Props) => (
  <Icon {...p}><path d="M2.5 12.5h4l2.5-7 4.5 13 2.5-6h5.5" /></Icon>
);
export const MenuIcon = (p: Props) => <Icon {...p}><path d="M4 7.5h16M4 12h16M4 16.5h16" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18" /></Icon>;
export const CheckIcon = (p: Props) => <Icon {...p}><path d="M5.5 12.5l4 4 9-9.5" /></Icon>;
