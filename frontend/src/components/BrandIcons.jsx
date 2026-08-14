// src/components/BrandIcons.jsx
export function InstagramIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
    </svg>
  );
}

export function YoutubeIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="1.5" y="5" width="21" height="14" rx="5" fill="#FF0033" />
      <path d="M10 8.6 L16 12 L10 15.4 Z" fill="#fff" />
    </svg>
  );
}

export function WhatsappIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        d="M17.3 6.7a7.4 7.4 0 0 0-11.6 8.9L5 20l4.5-1.2a7.4 7.4 0 0 0 10.6-9.9 7.3 7.3 0 0 0-2.8-2.2Zm-5.2 12a6 6 0 0 1-3.1-.85l-.22-.13-2.6.7.7-2.55-.15-.24a6.1 6.1 0 1 1 5.38 3.07Zm3.3-4.5c-.18-.1-1.06-.53-1.22-.58-.16-.06-.28-.1-.4.1-.12.18-.46.58-.56.7-.1.12-.2.13-.38.05a5 5 0 0 1-1.46-.9 5.5 5.5 0 0 1-1-1.25c-.1-.18 0-.28.08-.38.08-.08.18-.2.27-.3.09-.1.12-.18.18-.3.06-.12.03-.22-.02-.32-.05-.1-.4-.98-.55-1.34-.14-.35-.29-.3-.4-.3h-.34c-.12 0-.32.05-.48.23-.16.18-.63.62-.63 1.5s.65 1.75.74 1.87c.09.12 1.28 1.95 3.1 2.74.43.19.77.3 1.03.38.43.14.83.12 1.14.07.35-.05 1.06-.43 1.2-.85.15-.42.15-.78.1-.85-.04-.08-.16-.12-.34-.2Z"
        fill="#fff"
      />
    </svg>
  );
}