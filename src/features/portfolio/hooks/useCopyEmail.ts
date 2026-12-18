import { useCallback, useEffect, useRef, useState } from 'react';
import { buildEmailAddress, buildMailtoHref } from '../utils';

const COPY_FEEDBACK_MS = 2000;

interface UseCopyEmailResult {
  contactEmail: string;
  mailtoHref: string;
  hasCopied: boolean;
  handleCopyEmail: () => Promise<void>;
}

export function useCopyEmail(emailUser: string, emailDomain: string): UseCopyEmailResult {
  const [hasCopied, setHasCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const contactEmail = buildEmailAddress(emailUser, emailDomain);
  const mailtoHref = buildMailtoHref(emailUser, emailDomain);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setHasCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setHasCopied(false), COPY_FEEDBACK_MS);
    } catch {
      window.location.href = mailtoHref;
    }
  }, [contactEmail, mailtoHref]);

  return {
    contactEmail,
    mailtoHref,
    hasCopied,
    handleCopyEmail,
  };
}
