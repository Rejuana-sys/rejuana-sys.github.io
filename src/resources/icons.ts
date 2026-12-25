import { IconType } from "react-icons";
import { createElement } from "react";

import {
  HiArrowUp,
  HiArrowUpRight,
  HiOutlineLink,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiCalendarDays,
  HiArrowRight,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineRocketLaunch,
  HiOutlineRss,
  HiSparkles,
  HiHeart,
} from "react-icons/hi2";

import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
  PiImageDuotone,
  PiPaletteDuotone,
} from "react-icons/pi";

import { SiJavascript, SiNextdotjs, SiFigma, SiSupabase } from "react-icons/si";

import {
  FaDiscord,
  FaGithub,
  FaLinkedin,
  FaX,
  FaThreads,
  FaInstagram,
  FaXTwitter,
  FaFacebook,
  FaPinterest,
  FaWhatsapp,
  FaReddit,
  FaTelegram,
} from "react-icons/fa6";

// The multicolor Gmail mark stays in its brand colors rather than inheriting
// the gold text color of the portfolio.
const GmailLogo: IconType = ({ size = "1em", title, ...props }) =>
  createElement(
    "svg",
    { ...props, viewBox: "0 0 24 24", width: size, height: size, "aria-hidden": true },
    title ? createElement("title", null, title) : null,
    createElement("path", { fill: "#4285F4", d: "M1.63 20.73h3.82V11.45L0 7.36v11.73c0 .91.73 1.64 1.63 1.64Z" }),
    createElement("path", { fill: "#34A853", d: "M18.55 20.73h3.82c.9 0 1.63-.73 1.63-1.64V7.36l-5.45 4.09v9.28Z" }),
    createElement("path", { fill: "#FBBC04", d: "M18.55 4.36v7.09L24 7.36V4.91c0-1.98-2.26-3.12-3.84-1.93l-1.61 1.38Z" }),
    createElement("path", { fill: "#EA4335", d: "M5.45 11.45V4.36L12 9.27l6.55-4.91v7.09L12 16.36 5.45 11.45Z" }),
    createElement("path", { fill: "#C5221F", d: "M0 4.91v2.45l5.45 4.09V4.36L3.84 2.98C2.26 1.79 0 2.93 0 4.91Z" }),
  );

// A colorful folded sheet for the resume PDF, separate from the line icon set.
const ResumePaper: IconType = ({ size = "1em", title, ...props }) =>
  createElement(
    "svg",
    { ...props, viewBox: "0 0 24 24", width: size, height: size, "aria-hidden": true },
    title ? createElement("title", null, title) : null,
    createElement("path", { fill: "#F2F5FA", d: "M5 1.5h9l6 6V21a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 21V3A1.5 1.5 0 0 1 5 1.5Z" }),
    createElement("path", { fill: "#9CB9EF", d: "M14 1.5v6h6z" }),
    createElement("path", { fill: "#64748B", d: "M6.5 9.5H16v1.5H6.5zM6.5 13h7v1.5h-7z" }),
    createElement("rect", { x: 1.5, y: 16, width: 19.5, height: 6.5, rx: 1.6, fill: "#E54B4B" }),
    createElement("path", { fill: "none", stroke: "#FFFFFF", strokeWidth: 1.1, strokeLinecap: "round", strokeLinejoin: "round", d: "M4.7 20.7v-3h1.1a.8.8 0 0 1 0 1.6H4.7m4.4 1.4v-3h1a1.5 1.5 0 0 1 0 3h-1m5.1 0v-3h2.2m-2.2 1.4h1.8" }),
  );

export const iconLibrary = {
  arrowUp: HiArrowUp,
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  sparkle: HiSparkles,
  palette: PiPaletteDuotone,
  email: HiEnvelope,
  gmail: GmailLogo,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaX,
  twitter: FaXTwitter,
  threads: FaThreads,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  document: HiOutlineDocument,
  resumePaper: ResumePaper,
  rocket: HiOutlineRocketLaunch,
  rss: HiOutlineRss,
  heartFilled: HiHeart,
  javascript: SiJavascript,
  nextjs: SiNextdotjs,
  supabase: SiSupabase,
  figma: SiFigma,
  facebook: FaFacebook,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
  reddit: FaReddit,
  telegram: FaTelegram,
  instagram: FaInstagram,
} satisfies Record<string, IconType>;

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;

// Registers the names above with Once UI, so `<Icon name>` and every `icon`
// prop accept them and a typo is a type error.
declare module "@once-ui-system/core" {
  interface IconLibraryOverrides extends Record<IconName, true> {}
}
