import { Icon } from '@iconify/react';

import { getTechTagDefinition, type TechTagIcon } from '../../content/techTags';
import { InlineCopy } from './InlineCopy';

export type TechTagVariant = 'badge' | 'icon';

type TechTagProps = {
  readonly name: string;
  readonly variant?: TechTagVariant;
};

export function TechTag({ name, variant = 'badge' }: TechTagProps) {
  const tagIcon = getTechTagDefinition(name)?.icon;
  const iconOnly = variant === 'icon' && tagIcon !== undefined;

  return (
    <span
      className={`tech-tag tech-tag--${iconOnly ? 'icon' : 'badge'}`}
      data-tech-tag={name}
      title={iconOnly ? name : undefined}
      role={iconOnly ? 'img' : undefined}
      aria-label={iconOnly ? name : undefined}
    >
      {tagIcon && (
        <span className="tech-tag__icon" aria-hidden="true">
          <TechTagIconView icon={tagIcon} />
        </span>
      )}
      {!iconOnly && <span className="tech-tag__label"><InlineCopy copy={name} /></span>}
    </span>
  );
}

function TechTagIconView({ icon }: { readonly icon: TechTagIcon }) {
  if (icon.kind === 'image') {
    return (
      <img
        className={icon.crop === 'start' ? 'tech-tag__image--crop-start' : undefined}
        src={icon.src}
        alt=""
        decoding="async"
      />
    );
  }

  return <Icon icon={icon.data} style={{ color: icon.color }} width="1em" height="1em" aria-hidden="true" />;
}
