import { Skeleton } from 'skullet/react';
import './empty-post.css';

// Skullet measures these three lines. The adjacent empty-state message supplies the accessible description.
export default function EmptyPostSkeleton() {
  return (
    <div aria-hidden="true" className="pauta-post-skeleton">
      <Skeleton loading>
        <div className="pauta-post-skeleton-lines">
          <span>O começo de uma experiência que vale compartilhar.</span>
          <span>Uma decisão que mudou o trabalho.</span>
          <span>O que aconteceu depois.</span>
        </div>
      </Skeleton>
    </div>
  );
}
