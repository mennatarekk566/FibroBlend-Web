// Small line icons drawn as SVG, so the site needs no icon library.
const paths = {
  home: "M3 10.5 12 3l9 7.5M5.5 9.5V21h13V9.5",
  upload: "M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
  heart: "M12 20s-7-4.4-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.6 12 20 12 20Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 21a7.5 7.5 0 0 1 15 0",
  chat: "M4 5h16v11H9l-5 4V5Z",
  users: "M9 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M17 6.5a3 3 0 0 1 0 6M18.5 20a5.5 5.5 0 0 0-3-5",
  message: "M3 6h18v10H8l-5 4V6Z",
  logout: "M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h9",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01",
  check: "M5 12.5 9.5 17 19 7",
  arrow: "M9 6l6 6-6 6",
  file: "M6 3h8l4 4v14H6V3Zm8 0v4h4",
  image: "M4 5h16v14H4V5Zm0 10 4.5-4.5L13 15m-1.5-6.5h.01",
  droplet: "M12 3s6 6.4 6 10.5A6 6 0 0 1 6 13.5C6 9.4 12 3 12 3Z",
  calendar: "M4 6h16v14H4V6Zm4-3v4m8-4v4M4 11h16",
};

export default function Icon({ name, size = 18, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.info} />
    </svg>
  );
}
