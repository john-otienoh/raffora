type IconName = "calendar" | "ticket" | "heart" | "gift" | "gavel" | "screen";

type Capability = {
  title: string;
  description: string;
  icon: IconName;
  href: string;
  accent?: "coral";
};

const capabilities: Capability[] = [
  { title: "Event Management", description: "Set up the event and raffle details.", icon: "calendar", href: "/products/event-management/" },
  { title: "Ticketing & Registration", description: "Registration and check-in are planned.", icon: "ticket", href: "/products/ticketing-registration/", accent: "coral" },
  { title: "Fundraising", description: "Campaign workflows are planned.", icon: "heart", href: "/products/fundraising/", accent: "coral" },
  { title: "Auctions", description: "Lot and bidding tools are planned.", icon: "gavel", href: "/products/auctions/" },
  { title: "Raffles & Prize Draws", description: "Prepare and present a live draw.", icon: "gift", href: "/products/raffles-prize-draws/", accent: "coral" },
  { title: "Audience Engagement", description: "Interaction tools are planned.", icon: "screen", href: "/products/audience-engagement/" }
];

function CapabilityIcon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  };

  switch (name) {
    case "calendar":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="3.5" y="5" width="17" height="16" rx="2.2" /><path d="M7.5 3.5v3M16.5 3.5v3M4 9.5h16M8 13h2m4 0h2M8 17h2" /></svg>;
    case "ticket":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M4 7.2A2.2 2.2 0 0 0 6.2 5h11.6A2.2 2.2 0 0 0 20 7.2v2.1a2.7 2.7 0 0 0 0 5.4v2.1a2.2 2.2 0 0 0-2.2 2.2H6.2A2.2 2.2 0 0 0 4 16.8v-2.1a2.7 2.7 0 0 0 0-5.4V7.2Z" /><path d="M12 7.5v2m0 2.5v2m0 2.5v.1" /></svg>;
    case "heart":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M20.4 8.6c0 4.5-8.4 10.3-8.4 10.3S3.6 13.1 3.6 8.6A4.3 4.3 0 0 1 12 6.9a4.3 4.3 0 0 1 8.4 1.7Z" /><path d="M7.5 12h2.2l1.2-2.2 2.1 4.4 1.1-2.2h2.4" /></svg>;
    case "gavel":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m8 5 4.2 4.2m-6.3-2 4.1-4.1 5.1 5.1-4.1 4.1L5.9 7.2Zm6.6 6.6 4.1-4.1 3.2 3.2-4.1 4.1-3.2-3.2ZM3.5 20.5h12" /><path d="m10.3 12.5 2.4 2.4-3.9 3.9-2.4-2.4 3.9-3.9Z" /></svg>;
    case "gift":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M3.5 10h17v10.5h-17V10Zm-1-4h19v4h-19V6Zm9.5 0v14.5" /><path d="M12 6c-2.8 0-5.3-.5-5.3-2.2C6.7 1.5 10.8 2.1 12 6Zm0 0c2.8 0 5.3-.5 5.3-2.2 0-2.3-4.1-1.7-5.3 2.2Z" /></svg>;
    case "screen":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="3" y="4" width="18" height="13" rx="1.8" /><path d="M8 21h8m-4-4v4M6.5 8h11M6.5 11h7" /></svg>;
  }
}

export function CapabilityStrip() {
  return (
    <section className="capability-section" id="capabilities" aria-labelledby="capability-heading">
      <div className="section-intro capability-intro">
        <p className="section-kicker">What Raffora brings together</p>
        <h2 className="section-heading" id="capability-heading">Six capabilities.<br /><span>One connected event platform.</span></h2>
        <p className="section-description">Explore the six product areas Raffora is bringing together, starting with event and raffle workflows.</p>
      </div>
      <div className="capability-panel">
        {capabilities.map((item) => (
          <a className="capability-item" href={item.href} key={item.title}>
            <span className={`capability-icon${item.accent ? ` accent-${item.accent}` : ""}`}>
              <CapabilityIcon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
