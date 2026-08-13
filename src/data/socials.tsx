import { Instagram } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.5 2h-2.9v13.2a2.6 2.6 0 1 1-2-2.53V9.7a5.6 5.6 0 1 0 5 5.57V8.9a6.7 6.7 0 0 0 3.9 1.25V7.2a3.9 3.9 0 0 1-4-5.2Z" />
    </svg>
  );
}

export type SocialLink = {
  name: string;
  handle: string;
  url: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const socials: SocialLink[] = [
  {
    name: "Instagram",
    handle: "@storethanda",
    url: "https://www.instagram.com/storethanda",
    Icon: Instagram as unknown as ComponentType<SVGProps<SVGSVGElement>>,
  },
  {
    name: "TikTok",
    handle: "@storethanda",
    url: "https://www.tiktok.com/@storethanda",
    Icon: TikTokIcon,
  },
];
