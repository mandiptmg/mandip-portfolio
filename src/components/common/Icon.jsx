import {
  Aperture,
  Building2,
  Camera,
  Clapperboard,
  Focus,
  Plane,
  Rotate3d,
  Sofa,
  Sparkles,
  ThumbsUp,
  Zap,
  BookOpen,
  Home,
} from 'lucide-react';

// Only the icons referenced from the JSON files are bundled.
const ICONS = {
  Aperture,
  Building2,
  Camera,
  Clapperboard,
  Focus,
  Plane,
  Rotate3d,
  Sofa,
  Sparkles,
  ThumbsUp,
  Zap,
  BookOpen,
  Home,
};

/** Renders a Lucide icon by the name stored in JSON. Falls back to a camera aperture. */
export function DynamicIcon({ name, ...props }) {
  const Component = ICONS[name] || Aperture;
  return <Component aria-hidden="true" {...props} />;
}

const SOCIAL_PATHS = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </>
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.83v1.57h.05c.53-1 1.84-2.07 3.79-2.07 4.05 0 4.8 2.66 4.8 6.12v5.88h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z"
    />
  ),
  
 tiktok: (
  <path
    fill="currentColor"
    d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.1V2h-3.54v13.67a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6.03.89.12V9.27a6.4 6.4 0 1 0 5.55 6.35V8.7a8.3 8.3 0 0 0 4.86 1.56V6.72a4.84 4.84 0 0 1-1.09-.03Z"
  />
),
  youtube: (
    <>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        d="M21.6 7.2a2.5 2.5 0 0 0-1.75-1.77C18.3 5 12 5 12 5s-6.3 0-7.85.43A2.5 2.5 0 0 0 2.4 7.2C2 8.76 2 12 2 12s0 3.24.4 4.8a2.5 2.5 0 0 0 1.75 1.77C5.7 19 12 19 12 19s6.3 0 7.85-.43a2.5 2.5 0 0 0 1.75-1.77c.4-1.56.4-4.8.4-4.8s0-3.24-.4-4.8Z"
      />
      <path fill="currentColor" d="m10 15.2 5-3.2-5-3.2v6.4Z" />
    </>
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.37A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 0 16.2c-1.4 0-2.77-.37-3.97-1.07l-.28-.17-3.1.8.83-3.02-.19-.3A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.88 4.45 3.92 2.2.87 2.65.7 3.13.65.48-.04 1.55-.63 1.77-1.24.22-.61.22-1.14.15-1.25-.06-.11-.24-.17-.5-.3-.27-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.3.2-.57.07-.26-.13-1.1-.4-2.1-1.3-.78-.69-1.3-1.55-1.45-1.81-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.42-.8-1.94-.2-.5-.42-.43-.58-.44h-.5Z"
    />
  ),
};

export function SocialIcon({ platform, className = 'h-5 w-5' }) {
  const paths = SOCIAL_PATHS[platform];
  if (!paths) return null;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {paths}
    </svg>
  );
}
