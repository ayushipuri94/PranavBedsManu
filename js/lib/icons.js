// Small inline line-icons, shared by components. Use with raw(ICONS.name).
const svg = (body, cls = "ico") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const ICONS = {
  activity: svg(`<path d="M3 12h4l2-5 4 10 2-5h6"/>`),
  // paper plane ("sent")
  send: svg(`<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>`),
  down: svg(`<path d="M6 9l6 6 6-6"/>`),
};
