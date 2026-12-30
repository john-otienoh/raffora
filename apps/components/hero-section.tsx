function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="button-arrow">
      <path d="M3.5 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProductPreview() {
  return (
    <div className="product-preview" role="img" aria-label="Illustrative Raffora event raffle workspace">
      <div className="preview-topbar">
        <span className="preview-brand-dot" aria-hidden="true">r</span>
        <span className="preview-topbar-name">raffora</span>
        <span className="preview-sample-tag">SAMPLE EVENT</span>
        <span className="preview-user-mark" aria-hidden="true">A</span>
      </div>

      <div className="preview-layout">
        <aside className="preview-sidebar" aria-hidden="true">
          <span className="preview-side-label">WORKSPACE</span>
          <span className="preview-side-link preview-side-active"><i />Overview</span>
          <span className="preview-side-link"><i />Participants</span>
          <span className="preview-side-link"><i />Prizes &amp; rounds</span>
          <span className="preview-side-link"><i />Draw results</span>
          <div className="preview-side-event">
            <span>EVENT</span>
            <strong>Annual gathering</strong>
            <small>Sample workspace</small>
          </div>
        </aside>

        <div className="preview-main">
          <div className="preview-heading-row">
            <div>
              <span className="preview-overline">EVENT OVERVIEW</span>
              <h2>Annual gathering</h2>
              <p>Everything for your live draw, in one view.</p>
            </div>
            <span className="preview-status"><i /> Draft</span>
          </div>

          <div className="preview-stat-grid" aria-hidden="true">
            <div className="preview-stat-card"><span>PARTICIPANTS</span><strong>1,248</strong><small>Entries ready</small></div>
            <div className="preview-stat-card"><span>PRIZES</span><strong>18</strong><small>Across 4 rounds</small></div>
            <div className="preview-stat-card"><span>DRAW RULE</span><strong>No repeats</strong><small>Set for this event</small></div>
          </div>

          <div className="preview-lower-grid">
            <div className="preview-round-card">
              <div className="preview-card-heading"><strong>Draw plan</strong><span>View rounds <b>↗</b></span></div>
              <div className="preview-round-row"><span className="round-number">01</span><span><strong>Welcome prizes</strong><small>6 prizes</small></span><i className="round-state round-complete" /></div>
              <div className="preview-round-row"><span className="round-number">02</span><span><strong>Feature prizes</strong><small>8 prizes</small></span><i className="round-state" /></div>
              <div className="preview-round-row"><span className="round-number">03</span><span><strong>Grand finale</strong><small>4 prizes</small></span><i className="round-state" /></div>
            </div>
            <div className="preview-next-card">
              <span className="preview-next-kicker">UP NEXT</span>
              <div className="preview-prize-icon" aria-hidden="true">✳</div>
              <strong>Weekend escape</strong>
              <small>Feature prize · Round 2</small>
              <span className="preview-draw-button"><i />Ready for the draw</span>
            </div>
          </div>
          <p className="preview-disclaimer">Illustrative interface · sample event and figures</p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" />One platform for event operations and engagement</p>
        <h1 className="hero-title" id="hero-title">
          Bring event operations and <span>engagement together.</span>
        </h1>
        <p className="hero-description">
          Raffora is growing into one platform for event management, ticketing and registration, fundraising, auctions, raffles and prize draws, and audience engagement. Today, organisers can prepare and run live raffles while the broader ecosystem is in development.
        </p>
        <div className="hero-actions">
          <a className="button button-primary hero-primary" href="/contact/">
            Talk to our team <ArrowIcon />
          </a>
          <a className="button button-secondary" href="/products/">Explore the platform</a>
        </div>
        <p className="hero-trust-note">
          Start with the event and raffle workflow. Explore what is coming next.
        </p>
      </div>

      <div className="hero-visual">
        <span className="hero-orbit hero-orbit-soft" aria-hidden="true" />
        <span className="hero-orbit hero-orbit-coral" aria-hidden="true" />
        <ProductPreview />
      </div>
    </section>
  );
}
