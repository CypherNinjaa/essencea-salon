import { site } from "@/data/site";

/**
 * Floating WhatsApp action button.
 *
 * Net-new: the reference template has no floating action button, so the styling
 * here has no class to inherit. It is kept to the minimum needed for a fixed
 * circular button and uses only tokens already defined in the stylesheet, so it
 * still reads as part of the same system.
 *
 * Sits below the mobile nav overlay's stacking context but above page content.
 */
export function WhatsAppFab() {
  return (
    <a
      className="whatsapp-fab"
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message ${site.fullName} on WhatsApp`}
    >
      {/* Inline so the icon needs no network round-trip and inherits fill. */}
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
        <path d="M12 2A10 10 0 0 0 3.5 17.2L2 22l4.94-1.46A10 10 0 1 0 12 2zm0 18.2a8.16 8.16 0 0 1-4.16-1.14l-.3-.18-3.07.9.92-3-.2-.31A8.2 8.2 0 1 1 12 20.2z" />
      </svg>
    </a>
  );
}
