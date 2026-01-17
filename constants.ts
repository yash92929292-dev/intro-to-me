
import { Project, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/public-profile/settings/",
  github: "https://github.com",
  email: "Shivraj92929292@gmail.com"
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "MEDIAPIPE AI",
    category: "Android Development",
    image: "https://picsum.photos/seed/mediapipe/1200/800",
    color: "#ff3d00"
  },
  {
    id: 2,
    title: "BROWSER EXT",
    category: "Web Engineering",
    image: "https://picsum.photos/seed/extension/1200/800",
    color: "#e2e2e2"
  },
  {
    id: 3,
    title: "CLOUD ARCADE",
    category: "Google Cloud Achievement",
    image: "https://picsum.photos/seed/googlecloud/1200/800",
    color: "#4285F4"
  }
];
