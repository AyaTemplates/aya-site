import contactLinks from "../../configs/contact-links.json";

type ContactLink = { label: string; url: string; text?: string };

// Contact links block, shared by the About page and the Contact page.
// Edit the links in configs/contact-links.json.
export default function ContactLinks({ className = "" }: { className?: string }) {
  const groups = contactLinks.groups as ContactLink[][];
  if (!groups.length) return null;

  return (
    <div className={`zen-content text-[17px] ${className}`}>
      <h3>✧ {contactLinks.title}</h3>
      {groups.map((group, i) => (
        <p key={i}>
          {group.map((link, j) => (
            <span key={link.url}>
              {j > 0 && <br />}
              {link.label}:{" "}
              <a
                href={link.url}
                {...(link.url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener" })}
                className="break-words"
              >
                {link.text ?? link.url}
              </a>
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
