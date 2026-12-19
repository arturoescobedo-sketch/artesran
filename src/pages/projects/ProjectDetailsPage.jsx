import { Fragment, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CONTACT_EMAIL, usePageTitle } from '../../brand';
import ProjectSidebar from './ProjectSidebar';
import ProjectCard from './ProjectCard';
import CommentBox from './CommentBox';
import ProjectDescription from './ProjectDescription';
import { projectsUrl } from './filters';
import { findProject, formatMonth, projects, projectUrl, sampleDetails } from '../../data/projects';
import './projects.css';

// Keyed by the project id so the whole page starts fresh when moving between projects
// (gallery selection, open tab, comment text). Don't add per-component keys
// inside the page for this: sibling components with the same key confuse React.
export default function ProjectDetailsPage() {
  const { id } = useParams();
  return <ProjectDetails key={id} id={id} />;
}

function ProjectDetails({ id }) {
  const project = findProject(id);

  usePageTitle(project?.title);

  if (!project) return <Navigate to="/projects" replace />;
  // Old number addresses (/projects/1) move to the named one (/projects/movesmith).
  if (id !== project.slug) return <Navigate to={projectUrl(project)} replace />;

  const details = sampleDetails;
  const related = projects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div className="row">
      <ProjectSidebar />
      <div className="col-md-9">
        {project.videos && <ProjectVideos project={project} />}
        <section className="panel">
          <div className="panel-body">
            <div className="row">
            <div className="col-md-6">
              <Gallery images={project.gallery} />
            </div>
            <div className="col-md-6">
              <h4 className="project-detail__title">{project.title}</h4>
              <p>{project.summary ?? details.summary}</p>
              <div className="project-meta">
                <div className="project-meta__row">
                  <strong>Tech:</strong>{' '}
                  {project.categories.map((category, i) => (
                    <Fragment key={category}>
                      <Link rel="tag" to={projectsUrl({ category })}>
                        {category}
                      </Link>
                      {i < project.categories.length - 1 ? ', ' : '.'}
                    </Fragment>
                  ))}
                </div>
                {project.status && (
                  <div className="project-meta__row">
                    <strong>Status:</strong> {project.status}
                  </div>
                )}
                {project.facts?.map(({ label, value }) => (
                  <div className="project-meta__row" key={label}>
                    <strong>{label}:</strong> {value}
                  </div>
                ))}
              </div>
              <ContactButton project={project} />
              {project.link && (
                <a className="btn btn-pill btn-info project-link" href={project.link.url} target="_blank" rel="noreferrer">
                  <i className="fa fa-external-link" /> {project.link.label}
                </a>
              )}
            </div>
            </div>
          </div>
        </section>

        <DetailTabs description={project.description ?? details.description} updates={project.updates ?? []} />

        <div className="row project-grid">
          {related.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        <CommentBox placeholder={`Share your thoughts about ${project.title}...`} />
      </div>
    </div>
  );
}

// Email link with a message about this project already addressed.
function contactHref(project) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(project.title)}`;
}

// Opens the visitor's email app with a message about this project already addressed. Many visitors have no
// email app set up (webmail only), so the click also copies the address and shows it beside the button.
function ContactButton({ project }) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const reveal = () => {
    setShown(true);
    navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => setCopied(true), () => {});
  };
  return (
    <>
      <a className="btn btn-pill btn-primary" href={contactHref(project)} onClick={reveal}>
        <i className="fa fa-envelope" /> Get in touch
      </a>
      {shown && (
        <span className="contact-address">
          {CONTACT_EMAIL}
          {copied && <small> (copied)</small>}
        </span>
      )}
    </>
  );
}

// Full-width YouTube videos at the top of the page, each with an optional heading above and caption under,
// then the project's Get in touch line. youtube-nocookie.com doesn't set YouTube cookies until the visitor presses play.
function ProjectVideos({ project }) {
  const { invite } = project;
  return (
    <section className="panel">
      <div className="panel-body">
        {project.videos.map(({ id, title, heading, caption }) => (
          <div className="project-video" key={id}>
            {heading && <h4 className="project-video__heading">{heading}</h4>}
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
              title={title}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
            {caption && <p className="project-gallery__caption">{caption}</p>}
          </div>
        ))}
        {invite && (
          <p className="project-video__invite">
            <strong>{invite.lead}</strong> {invite.text} Get in touch at{' '}
            <a href={contactHref(project)}>{CONTACT_EMAIL}</a>.
          </p>
        )}
      </div>
    </section>
  );
}

// Big image with clickable thumbnails underneath (thumbnails only when there's more than one image).
// The big image opens full size in a new tab; an image's optional `caption` is shown under it.
function Gallery({ images }) {
  const [selected, setSelected] = useState(0);
  const image = images[selected];
  return (
    <>
      <div className="project-gallery__main">
        <a href={image.full} target="_blank" rel="noreferrer" title="Open full size">
          <img src={image.full} alt={image.caption ?? ''} />
        </a>
        {image.caption && <p className="project-gallery__caption">{image.caption}</p>}
      </div>
      {images.length > 1 && <div className="project-gallery__thumbs">
        {images.map((img, i) => (
          <a
            href="#"
            key={i}
            className={i === selected ? 'is-selected' : undefined}
            aria-label={`Show image ${i + 1}`}
            aria-current={i === selected || undefined}
            onClick={(e) => {
              e.preventDefault();
              setSelected(i);
            }}
          >
            <img src={img.thumb} alt="" />
          </a>
        ))}
      </div>}
    </>
  );
}

function DetailTabs({ description, updates }) {
  const [tab, setTab] = useState('description');
  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'updates', label: `Updates (${updates.length})` },
  ];

  return (
    <section className="panel">
      <header className="panel-heading project-tabs">
        <ul className="nav nav-tabs" role="tablist">
          {tabs.map((t) => (
            <li key={t.id} className={tab === t.id ? 'active' : undefined}>
              <a
                href="#"
                role="tab"
                aria-selected={tab === t.id}
                onClick={(e) => {
                  e.preventDefault();
                  setTab(t.id);
                }}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </header>
      <div className="panel-body">
        <div className="tab-content">
          {tab === 'description' ? (
            <div className="tab-pane active">
              {/* Real projects have a structured write-up; sample projects a list of paragraphs. */}
              {Array.isArray(description) ? (
                <>
                  <h4 className="project-description__title">Project Description</h4>
                  {description.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </>
              ) : (
                <ProjectDescription {...description} />
              )}
            </div>
          ) : (
            <div className="tab-pane active">
              {updates.map((u, i) => (
                <article className="review-item" key={i}>
                  <img className="review-item__avatar" src={u.avatar} alt="" />
                  <div>
                    <span className="review-item__text">{u.text}</span>
                    <p>
                      <i className="fa fa-clock-o" /> {formatMonth(u.date)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
