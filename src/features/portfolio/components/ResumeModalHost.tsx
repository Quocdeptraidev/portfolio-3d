import { lazy, Suspense } from 'react';
import type { Locale } from '@/i18n';
import { useResumeModalStore } from '../store';

const LazyResumeModalContent = lazy(() =>
  import('./ResumeModal').then((mod) => ({ default: mod.ResumeModalContent })),
);

interface ResumeModalHostProps {
  locale: Locale;
}

export function ResumeModalHost({ locale }: ResumeModalHostProps) {
  const isOpen = useResumeModalStore((state) => state.isOpen);

  if (!isOpen) return null;

  return (
    <Suspense fallback={null}>
      <LazyResumeModalContent locale={locale} />
    </Suspense>
  );
}
