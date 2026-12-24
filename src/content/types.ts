import type { ProjectTag } from './projectTags';

export type HeroContent = {
  readonly eyebrow: string;
  readonly title: readonly string[];
  readonly lead: string;
};

export type VisualPanelContent = {
  readonly kicker: string;
  readonly title: string;
};

export type VisualPanelCard = {
  readonly heading: string;
  readonly status: string;
  readonly metric: string;
};

export type BlogVisualPanelContent = VisualPanelContent & {
  readonly cards: readonly VisualPanelCard[];
};

export type WorkflowStep = {
  readonly index: string;
  readonly title: string;
  readonly text: string;
};

export type ProcessStep = WorkflowStep;

export type TimelineItem = {
  readonly date: string;
  readonly title: string;
  readonly text: string;
};

export type StatementContent = {
  readonly kicker: string;
  readonly title: string;
  readonly text: string;
};

export type CallToAction = {
  readonly eyebrow: string;
  readonly title: string;
  readonly label: string;
  readonly target: string;
};

export type HomeCard = {
  readonly label: string;
  readonly description: string;
};

export type HomeContent = {
  readonly kicker: string;
  readonly portfolioSections: string;
  readonly cards: {
    readonly about: HomeCard;
    readonly projects: HomeCard;
    readonly skills: HomeCard;
    readonly blog: HomeCard;
  };
  readonly basedIn: string;
  readonly workingWorldwide: string;
};

export type AboutContent = {
  readonly hero: HeroContent;
  readonly visualPanel: VisualPanelContent;
  readonly workflow: {
    readonly heading: string;
    readonly intro: string;
    readonly steps: readonly WorkflowStep[];
    readonly example: {
      readonly label: string;
      readonly title: string;
      readonly text: string;
      readonly steps: readonly ProcessStep[];
    };
  };
  readonly timeline: {
    readonly heading: string;
    readonly intro: string;
    readonly items: readonly TimelineItem[];
  };
  readonly statement: StatementContent;
  readonly cta: CallToAction;
};

export type ProjectDetail = {
  readonly label: string;
  readonly text: string;
};

export type ProjectExternalLink = {
  readonly provider: 'github' | 'vercel';
  readonly href: string;
};

export type Project = {
  readonly slug: string;
  readonly caseStudySlug?: string;
  readonly externalLink?: ProjectExternalLink;
  readonly index: string;
  readonly category: string;
  readonly tags: readonly ProjectTag[];
  readonly title: string;
  readonly description: string;
  readonly descriptionDetail?: string;
  readonly facts: readonly string[];
  readonly outcome: string;
  readonly anchor: string;
  readonly details: readonly ProjectDetail[];
};

export type ProjectsContent = {
  readonly hero: HeroContent;
  readonly visualPanel: VisualPanelContent;
  readonly selected: {
    readonly projects: readonly Project[];
  };
  readonly cta: CallToAction;
};

export type ToolBand = {
  readonly title: string;
  readonly tools: readonly string[];
};

export type SolutionBoundaryContent = {
  readonly eyebrow: string;
  readonly title: readonly string[];
  readonly lead: string;
  readonly decision: {
    readonly currentTitle: string;
    readonly currentText: string;
    readonly question: string;
    readonly yes: string;
    readonly no: string;
    readonly stay: { readonly title: string; readonly text: string; readonly meta: string };
    readonly rise: { readonly title: string; readonly text: string; readonly meta: string };
    readonly center: string;
  };
  readonly layersHeading: string;
  readonly layers: readonly { readonly title: string; readonly text: string }[];
  readonly principles: readonly { readonly title: string; readonly text: string }[];
  readonly practiceHeading: string;
  readonly examples: readonly {
    readonly title: string;
    readonly label: string;
    readonly projectSlug: string;
    readonly icon: string;
  }[];
  readonly musicNote: string;
};

export type SkillsContent = {
  readonly visualPanel: VisualPanelContent;
  readonly boundary: SolutionBoundaryContent;
  readonly stack: {
    readonly heading: string;
    readonly intro: string;
    readonly bands: readonly ToolBand[];
  };
  readonly cta: CallToAction;
};

export type BlogContent = {
  readonly eyebrow: string;
  readonly title: readonly string[];
  readonly intro: string;
  readonly visualPanel: BlogVisualPanelContent;
};

export type PortfolioContent = {
  readonly about: AboutContent;
  readonly projects: ProjectsContent;
  readonly skills: SkillsContent;
  readonly blog: BlogContent;
};
