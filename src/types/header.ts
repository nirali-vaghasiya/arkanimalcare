// src/types/header.ts
export interface WpLink {
  url: string;
  title: string;
  target: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  children: NavItem[];
}

export interface HeaderSocial {
  icon: string;
  url: string;
}

export interface HeaderLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HeaderData {
  logo: HeaderLogo | null;
  phone: string;
  email: string;
  cta: WpLink | null;
  socials: HeaderSocial[];
  menu: NavItem[];
}

export interface HeaderAcfRaw {
  headerLogo: { node: { sourceUrl: string; altText: string; mediaDetails: { width: number; height: number } | null } | null } | null;
  headerPhone: string | null;
  headerEmail: string | null;
  headerCtaButton: WpLink | null;
  headerSocialLinks: { socialIcon: string | null; socialUrl: string | null }[] | null;
}

export interface MenuItemRaw {
  id: string;
  label: string;
  uri: string;
  parentId: string | null;
}
