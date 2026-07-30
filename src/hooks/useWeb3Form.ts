import { useState, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_URL } from '../utils/web3forms';

interface Web3FormOptions {
  subject: string;
  fromName: string;
  successMessage: string;
  errorMessage?: string;
  onSuccess?: () => void;
  accessKey?: string;
}

interface Web3FormState {
  isSubmitting: boolean;
  submit: (formData: Record<string, unknown>) => Promise<boolean>;
}

export function useWeb3Form(options: Web3FormOptions): Web3FormState {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  const submit = useCallback(
    async (formData: Record<string, unknown>): Promise<boolean> => {
      if (submittingRef.current) return false;
      submittingRef.current = true;
      setIsSubmitting(true);

      try {
        const payload = {
          access_key: options.accessKey || WEB3FORMS_ACCESS_KEY,
          subject: options.subject,
          from_name: options.fromName,
          ...formData,
        };

        const res = await fetch(WEB3FORMS_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const result = await res.json();

        if (result.success) {
          toast.success(options.successMessage);
          options.onSuccess?.();
          return true;
        } else {
          toast.error(options.errorMessage || 'Something went wrong. Please try again.');
          return false;
        }
      } catch {
        toast.error(options.errorMessage || 'Something went wrong. Please try again.');
        return false;
      } finally {
        setIsSubmitting(false);
        submittingRef.current = false;
      }
    },
    [options.subject, options.fromName, options.successMessage, options.errorMessage, options.onSuccess]
  );

  return { isSubmitting, submit };
}
