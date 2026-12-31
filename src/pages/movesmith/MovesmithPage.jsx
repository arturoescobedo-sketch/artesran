import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { APP_NAME, CONTACT_EMAIL, usePageTitle } from '../../brand';
import { movesmithPage as page } from '../../data/movesmith';
import { findProject } from '../../data/projects';
import './movesmith.css';

const YEAR = new Date().getFullYear();
const contactHref =`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(page.emailSubject)}`;

// Movesmith's own one-column page, outside the site layout (no side menu or header badges): it's the page
// the videos, the CiviCRM extension and public posts link to. Text and media are in data/movesmith.js.
export default function MovesmithPage() {
  const { hash } = useLocation();
  usePageTitle(findProject('movesmith').preview.title);

  // The site layout scrolls to the top on page change, but this page isn't inside it.
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [hash]);

  const { top, mainVideo, benefits, more, data, setup, moreVideos, tryIt, developers } = page;
  return (
    <div className="ms-page">
      <header className="ms-header">
        <div className="ms-wrap ms-header__inner">
          <Link to="/" className="ms-header__brand">
            {APP_NAME}
          </Link>
          <Link to="/projects" className="ms-header__back">
            <i className="fa fa-angle-left" /> All projects
          </Link>
        </div>
      </header>

      <main>
        <section className="ms-top">
          <div className="ms-wrap ms-narrow">
            <p className="ms-top__eyebrow">{top.eyebrow}</p>
            <h1 className="ms-top__heading">{top.heading}</h1>
            <p className="ms-top__text">{top.text}</p>
            <div className="ms-buttons">
              <ContactButton />
              <a href="#guide" className="ms-btn ms-btn--outline">
                See how it works
              </a>
            </div>
          </div>
        </section>

        <section className="ms-section">
          <div className="ms-wrap ms-video-main">
            <Video video={mainVideo} />
          </div>
        </section>

        <section className="ms-section ms-section--tint">
          <div className="ms-wrap ms-cards">
            {benefits.map((b) => (
              <article className="ms-card" key={b.heading}>
                <img src={b.image} alt={b.alt} width="600" height="1020" loading="lazy" />
                <h3>{b.heading}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ms-section">
          <div className="ms-wrap ms-split">
            <img src={more.image} alt={more.alt} width="600" height="1020" loading="lazy" />
            <div>
              <h2>{more.heading}</h2>
              <ItemList items={more.items} />
            </div>
          </div>
        </section>

        <section className="ms-section ms-section--tint">
          <div className="ms-wrap ms-narrow">
            <h2>{data.heading}</h2>
            <ItemList items={data.items} />
          </div>
        </section>

        <section className="ms-section" id="guide">
          <div className="ms-wrap ms-narrow">
            <h2>{setup.heading}</h2>
            <p>{setup.text}</p>
            <p>
              <a href={setup.guide.url} target="_blank" rel="noreferrer" className="ms-btn">
                <i className="fa fa-file-pdf-o" /> {setup.guide.label}
              </a>
            </p>
            <dl className="ms-facts">
              {setup.facts.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="ms-section ms-section--tint">
          <div className="ms-wrap ms-videos">
            {moreVideos.map((v) => (
              <Video video={v} key={v.id} />
            ))}
          </div>
        </section>

        <section className="ms-section ms-try">
          <div className="ms-wrap ms-narrow">
            <h2>{tryIt.heading}</h2>
            <p>
              {tryIt.text} Get in touch at <a href={contactHref}>{CONTACT_EMAIL}</a>.
            </p>
            <ContactButton />
          </div>
        </section>

        <section className="ms-section ms-dev">
          <div className="ms-wrap ms-narrow">
            <details>
              <summary>{developers.heading}</summary>
              <ItemList items={developers.items} />
            </details>
          </div>
        </section>
      </main>

      <footer className="ms-footer">
        <div className="ms-wrap">
          {YEAR} &copy; {APP_NAME}
        </div>
      </footer>
    </div>
  );
}

// Opens an email to questions@artesran.com. Many visitors have no email app set up (webmail only), so the
// click also copies the address and shows it beside the button, as on the other project pages.
function ContactButton() {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const reveal = () => {
    setShown(true);
    navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => setCopied(true), () => {});
  };
  return (
    <>
      <a href={contactHref} className="ms-btn" onClick={reveal}>
        <i className="fa fa-envelope" /> Get in touch
      </a>
      {shown && (
        <span className="ms-address">
          {CONTACT_EMAIL}
          {copied && <small> (copied)</small>}
        </span>
      )}
    </>
  );
}

// youtube-nocookie.com doesn't set YouTube cookies until the visitor presses play.
function Video({ video }) {
  return (
    <figure className="ms-video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
        title={video.title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
      <figcaption>
        <strong>{video.caption.lead}</strong> {video.caption.text}
      </figcaption>
    </figure>
  );
}

function ItemList({ items }) {
  return (
    <ul className="ms-list">
      {items.map(({ lead, text }) => (
        <li key={lead}>
          <strong>{lead}</strong> {text}
        </li>
      ))}
    </ul>
  );
}
