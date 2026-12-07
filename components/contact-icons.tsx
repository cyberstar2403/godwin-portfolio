import { contact } from "@/lib/projects";

const channels = [
  {
    label: "LinkedIn",
    href: contact.linkedin,
    icon: <path fill="currentColor" d="M6.5 8.25a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5ZM5 10h3v9H5zm5 0h2.9v1.2a3.3 3.3 0 0 1 2.8-1.4c2.7 0 3.3 1.7 3.3 4V19h-3v-4.6c0-1.1-.2-2-1.5-2-1.4 0-1.5 1.1-1.5 2V19h-3z" />,
  },
  {
    label: "X",
    href: contact.x,
    icon: <path fill="currentColor" d="M17.6 4h2.5l-5.9 6.8L21 20h-5.3l-4.2-5.5L6.7 20H4.1l6.2-7.1L3.7 4h5.5l3.8 5zm-.9 14.4h1.4L8.4 5.5H6.9z" />,
  },
  {
    label: "WhatsApp",
    href: contact.whatsapp,
    icon: (
      <>
        <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4l-4.1 1.1 1.1-4a8.5 8.5 0 1 1 15.6-4.5Z" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        <path fill="currentColor" d="M9 7.2c-.3-.1-.7 0-1 .3-.6.5-.9 1.1-.9 1.8 0 1.8 1.5 3.7 3.2 5 1.5 1.2 3.6 2.3 5 1.9.6-.2 1.2-.7 1.4-1.3.1-.3.1-.6-.2-.7l-2-1c-.3-.1-.5-.1-.7.2l-.6.7c-.2.3-.4.2-.7.1-1.3-.6-2.3-1.5-3-2.7-.2-.3-.1-.5.1-.7l.5-.6c.1-.2.1-.4 0-.7L9.3 8c-.1-.4-.2-.7-.3-.8Z" />
      </>
    ),
  },
  {
    label: "Email",
    href: `mailto:${contact.email}`,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4.5 7 7.5 5.8L19.5 7" />
      </g>
    ),
  },
];

export function ContactIcons() {
  return (
    <ul className="contact-icons" aria-label="Contact links">
      {channels.map(({ label, href, icon }) => (
        <li key={label}>
          <a href={href} aria-label={label} title={label}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
              {icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
