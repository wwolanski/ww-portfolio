import { useCallback, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router';

import { FooterCta } from '../../components/ui/ClosingSections';
import { InlineCopy } from '../../components/ui/InlineCopy';
import { ProjectModal } from '../../components/ui/ProjectModal';
import { ProjectBadge } from '../../components/ui/ProjectBadge';
import { ProjectResourceAction } from '../../components/ui/ProjectResourceAction';
import { TechTag } from '../../components/ui/TechTag';
import { getProjectLogo } from '../../content/projectLogos';
import type { Project } from '../../content/types';
import type { SiteContent } from '../../content/siteContent';
import { getLocalizedPath } from '../../routing/locale';

type ProjectsPageProps = {
  readonly site: SiteContent;
  readonly showProjectDetails?: boolean;
};

export function ProjectsPageContent({ site, showProjectDetails = true }: ProjectsPageProps) {
  const { projects: content } = site.portfolio;
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const requestedProjectSlug = searchParams.get('caseStudy');
  const activeProjectSlug = requestedProjectSlug === 'repoatlas' ? 'mono-atlas' : requestedProjectSlug;
  const activeProject = content.selected.projects.find((project) => project.slug === activeProjectSlug) ?? null;

  const openProject = useCallback((project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set('caseStudy', project.slug);
      return next;
    });
  }, [setSearchParams]);

  const closeProject = useCallback(() => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.delete('caseStudy');
      return next;
    }, { replace: true });
  }, [setSearchParams]);

  const viewPolishVersion = useCallback((slug: string) => {
    void navigate(`${getLocalizedPath('pl', '/projects')}?caseStudy=${encodeURIComponent(slug)}`);
  }, [navigate]);

  return (
    <>
      <section className="content-section">
        <div className="project-list">
          {content.selected.projects.map((project) => (
            <ProjectRow
              key={project.slug}
              project={project}
              site={site}
              showProjectDetails={showProjectDetails}
              onOpen={openProject}
            />
          ))}
        </div>
      </section>

      <FooterCta site={site} content={content.cta} />
      {activeProject && (
        <ProjectModal
          project={activeProject}
          locale={site.locale}
          messages={site.messages}
          triggerRef={triggerRef}
          onClose={closeProject}
          onViewPolish={() => viewPolishVersion(activeProject.caseStudySlug ?? activeProject.slug)}
        />
      )}
    </>
  );
}

type ProjectRowProps = {
  readonly project: Project;
  readonly site: SiteContent;
  readonly showProjectDetails: boolean;
  readonly onOpen: (project: Project, trigger: HTMLButtonElement) => void;
};

function ProjectRow({ project, site, showProjectDetails, onOpen }: ProjectRowProps) {
  const contentLabel = site.messages.projectContent.caseStudy;
  const contentAriaLabel = site.messages.projectContent.openCaseStudy(project.title);
  const logo = getProjectLogo(project.slug);

  return (
    <article className="project-row" id={showProjectDetails ? undefined : project.anchor} data-project-slug={project.slug}>
      <div className="project-meta">
        <span>{project.index}</span>
        <span>{project.category}</span>
        <div className="project-tags">
          {project.tags.map((tag) => <ProjectBadge key={tag} tag={tag} />)}
        </div>
        <ProjectLogo project={project} src={logo} />
      </div>
      <div className="project-body">
        <div className="project-title-row">
          <h3><InlineCopy copy={project.title} /></h3>
          <button
            type="button"
            className="project-content-button"
            aria-label={contentAriaLabel}
            onClick={(event) => onOpen(project, event.currentTarget)}
          >
            <span>{contentLabel}</span>
            <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
        <div className="project-description">
          <p className="project-description__summary"><InlineCopy copy={project.description} /></p>
          {project.descriptionDetail && (
            <p className="project-description__detail"><InlineCopy copy={project.descriptionDetail} /></p>
          )}
        </div>
        <div className="project-facts-row">
          <ul>{project.facts.map((fact) => <li key={fact}><TechTag name={fact} /></li>)}</ul>
          <ProjectResourceAction project={project} locale={site.locale} messages={site.messages} />
        </div>
        {showProjectDetails && (
          <div className="project-details" id={project.anchor}>
            {project.details.map((detail) => <div key={detail.label}><b><InlineCopy copy={detail.label} /></b><span><InlineCopy copy={detail.text} /></span></div>)}
          </div>
        )}
      </div>
    </article>
  );
}

type ProjectLogoProps = {
  readonly project: Project;
  readonly src: string | null;
};

function ProjectLogo({ project, src }: ProjectLogoProps) {
  return (
    <div
      className={`project-logo${src ? '' : ' project-logo--placeholder'}`}
      role="img"
      aria-label={`Project logo: ${project.title}`}
    >
      {src ? (
        <img src={src} alt="" loading="lazy" decoding="async" />
      ) : (
        <>
          <span className="project-logo__mark" aria-hidden="true">{getProjectMonogram(project.title)}</span>
          <small aria-hidden="true">logo</small>
        </>
      )}
    </div>
  );
}

function getProjectMonogram(title: string): string {
  return title
    .split(/[\s/-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();
}
