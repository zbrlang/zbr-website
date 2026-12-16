import Shell from "@/components/home/Shell";

const WAYS = [
  { name: "Email Support", text: "Direct support for technical issues and inquiries.", action: "contact@zbrlang.tech", href: "mailto:contact@zbrlang.tech" },
  { name: "Community Discord", text: "Join our community to get help from other developers.", action: "Join Discord", href: "#" },
  { name: "GitHub Issues", text: "Found a bug? Report it on our GitHub repository.", action: "Open Issue", href: "https://github.com/zbrlang/zbr/issues" },
  { name: "Twitter / X", text: "Follow us for the latest updates and announcements.", action: "@zbrlang", href: "#" },
];

export default function ContactContent() {
  return (
    <Shell title="Contact & Support" word="CONTACT" lead="Have questions about ZBR? Whether you need help with your code or want to report a bug, we're here to help.">
      <section className="section">
        <div className="tiles two">
          {WAYS.map((w) => (
            <a key={w.name} href={w.href} className="tile big" data-rise>
              <h2>{w.name}</h2>
              <p>{w.text}</p>
              <span className="go">{w.action}</span>
            </a>
          ))}
        </div>
      </section>
    </Shell>
  );
}
