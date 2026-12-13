import type { SVGProps } from "react";

/** Simple chat-bubble-with-phone glyph used for WhatsApp actions. */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M12 2.75a9.25 9.25 0 0 0-7.98 13.93L2.75 21.25l4.7-1.23A9.25 9.25 0 1 0 12 2.75Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 7.6c-.2-.45-.42-.46-.62-.47h-.53a1 1 0 0 0-.73.34 3.06 3.06 0 0 0-.96 2.28c0 1.34.98 2.64 1.12 2.82.14.18 1.9 3.02 4.67 4.11 2.3.9 2.77.73 3.27.68.5-.04 1.62-.66 1.84-1.3.23-.64.23-1.19.16-1.3-.07-.12-.25-.18-.52-.32s-1.62-.8-1.87-.89c-.25-.09-.43-.14-.62.14-.18.27-.7.89-.87 1.07-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.62-1.52-1.9-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.13-.16.18-.27.27-.46.09-.18.05-.34-.02-.48-.07-.13-.6-1.48-.84-2.01Z"
        fill="currentColor"
      />
    </svg>
  );
}
