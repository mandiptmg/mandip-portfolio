
import {
  Accessibility,
  Aperture,
  BookOpen,
  Building2,
  Camera,
  Clapperboard,
  Code,
  Focus,
  Gauge,
  Home,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Plane,
  Plug,
  Rotate3d,
  Server,
  ShieldCheck,
  Sofa,
  Sparkles,
  ThumbsUp,
  Zap,
} from "lucide-react";

import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";

/**
 * Centralized icon registry.
 * Only icons referenced in JSON configuration are included.
 */
const ICONS = {
  Accessibility,
  Aperture,
  BookOpen,
  Building2,
  Camera,
  Clapperboard,
  Code,
  Focus,
  Gauge,
  Home,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Plane,
  Plug,
  Rotate3d,
  Server,
  ShieldCheck,
  Sofa,
  Sparkles,
  ThumbsUp,
  Zap,
};

/**
 * Renders a Lucide icon dynamically using its JSON name.
 * Falls back to Aperture if the icon is unavailable.
 */
export function DynamicIcon({ name, ...props }) {
  const IconComponent = ICONS[name] ?? Aperture;

  return (
    <IconComponent
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

/**
 * Social media icon registry.
 */
const SOCIAL_ICONS = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: Mail,
  whatsapp: FaWhatsapp,
  tiktok: FaTiktok,
  youtube: FaYoutube,
};

/**
 * Renders a social media icon based on platform name.
 */
export function SocialIcon({
  platform,
  className = "h-5 w-5",
}) {
  const IconComponent = SOCIAL_ICONS[platform?.toLowerCase()];

  if (!IconComponent) return null;

  return (
    <IconComponent
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}
