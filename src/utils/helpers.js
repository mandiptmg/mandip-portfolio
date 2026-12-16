/** Join class names, skipping falsy values. */
export const cn = (...classes) => classes.filter(Boolean).join(' ');

/** Build a wa.me link with a prefilled message. */
export const whatsappLink = (number, message = '') =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
export const todayISO = () => {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

/** Absolute URL for a site path (used for canonical / social tags). */
export const absoluteUrl = (base, path = '/') =>
  `${base.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
