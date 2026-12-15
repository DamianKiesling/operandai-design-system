<!--
  Sidebar logo — Figma: Sidebar logo (313:4867). The Operandai mark: an ampersand in an aqua ring, 24px.
  Exported from Figma as is (paths, aqua drop shadows and the ring's radial gradient). Decorative next to the
  "OPERANDAI" wordmark; pass `label` when it stands alone (collapsed sidebar).
-->
<script lang="ts">
  let { size = 24, label }: { size?: number; label?: string } = $props();
  const uid = $props.id();
</script>

<svg class="oai-sidebar-logo" width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
  role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>
  <g filter="url(#{uid}-f0)">
    <path d="M15.3026 17.776L9.7986 11.9094C9.34347 11.4116 8.93813 10.9636 8.5826 10.5654C8.24127 10.1529 7.97103 9.72627 7.77193 9.28537C7.5728 8.83027 7.47327 8.28981 7.47327 7.66404C7.47327 6.48361 7.79327 5.60894 8.43327 5.04004C9.07327 4.47114 9.9906 4.18671 11.1853 4.18671C12.3515 4.18671 13.2617 4.46404 13.9159 5.01871C14.5701 5.55914 14.8973 6.36981 14.8973 7.45071C14.8973 8.10494 14.7764 8.65247 14.5346 9.09337C14.307 9.52004 14.0297 9.86847 13.7026 10.1387C13.3755 10.3947 13.0555 10.608 12.7426 10.7787L11.9533 9.84004V9.54137C12.3657 9.31381 12.6715 9.06494 12.8706 8.79471C13.0839 8.52447 13.1906 8.13337 13.1906 7.62137C13.1906 6.91027 13.0057 6.41961 12.6359 6.14937C12.2804 5.86494 11.7897 5.72271 11.1639 5.72271C10.5381 5.72271 10.0475 5.85781 9.69193 6.12804C9.3506 6.39827 9.17993 6.87471 9.17993 7.55737C9.17993 8.16894 9.3008 8.69514 9.5426 9.13604C9.7986 9.56271 10.0973 9.94671 10.4386 10.288C10.7941 10.6294 11.1213 10.9707 11.4199 11.312L15.7719 16.0054V17.7547L15.3026 17.776ZM18.4386 11.824V15.1094C18.4386 16.6027 18.0119 17.6836 17.1586 18.352C16.3052 19.0063 15.1959 19.3334 13.8306 19.3334H10.1613C8.7106 19.3334 7.61547 18.992 6.87593 18.3094C6.1506 17.6267 5.7808 16.7236 5.7666 15.6C5.7666 15.0169 5.87327 14.4125 6.0866 13.7867C6.29993 13.1609 6.69103 12.5565 7.25993 11.9734C7.84303 11.3903 8.6537 10.864 9.69193 10.3947L10.9719 11.6747C10.2039 11.9165 9.5568 12.2365 9.0306 12.6347C8.5186 13.0329 8.12747 13.488 7.85727 14C7.60127 14.4978 7.47327 15.0311 7.47327 15.6C7.47327 16.2685 7.6937 16.7947 8.1346 17.1787C8.5897 17.5627 9.44304 17.7547 10.6946 17.7547H13.8519C14.3924 17.7547 14.883 17.6978 15.3239 17.584C15.7648 17.456 16.1133 17.2356 16.3692 16.9227C16.6395 16.5956 16.7746 16.1263 16.7746 15.5147V12.1654L17.1159 11.824H18.4386Z" fill="#F6F5F3" />
  </g>
  <g filter="url(#{uid}-f1)">
    <path d="M22.8333 11.8334C22.8333 17.9085 17.9084 22.8334 11.8333 22.8334C5.75812 22.8334 0.833252 17.9085 0.833252 11.8334C0.833252 5.75824 5.75812 0.833374 11.8333 0.833374C17.9084 0.833374 22.8333 5.75824 22.8333 11.8334Z" stroke-width="1.66667" stroke="url(#{uid}-g)" />
  </g>
  <defs>
    <filter id="{uid}-f0" x="5.7666" y="4.18671" width="13.0055" height="15.48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feFlood flood-opacity="0" result="BackgroundImageFix" />
      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
      <feOffset dx="0.333333" dy="0.333333" />
      <feComposite in2="hardAlpha" operator="out" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.368627 0 0 0 0 0.803922 0 0 0 0 0.768627 0 0 0 1 0" />
      <feBlend mode="normal" in2="BackgroundImageFix" result="shadow" />
      <feBlend mode="normal" in="SourceGraphic" in2="shadow" result="shape" />
    </filter>
    <filter id="{uid}-f1" x="0" y="0" width="23.9998" height="23.6666" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feFlood flood-opacity="0" result="BackgroundImageFix" />
      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
      <feOffset dx="0.333333" />
      <feComposite in2="hardAlpha" operator="out" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.00392157 0 0 0 0 0.984314 0 0 0 0 0.886275 0 0 0 1 0" />
      <feBlend mode="normal" in2="BackgroundImageFix" result="shadow" />
      <feBlend mode="normal" in="SourceGraphic" in2="shadow" result="shape" />
    </filter>
    <radialGradient id="{uid}-g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(16.8333 8.08337) rotate(-136.067) scale(9.48867)">
      <stop stop-color="#5FFDF2" /><stop offset="1" stop-color="#46E1D6" />
    </radialGradient>
  </defs>
</svg>

<style>
  .oai-sidebar-logo { display: block; flex: none; }
</style>
