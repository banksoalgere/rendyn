'use client';

import { useRef, useState } from 'react';
import { ApprovalCard, type ApprovalCardStatus } from '@/components/agents/approval-card';

type Decision = 'approved' | 'rejected';

export function ReviewDecision({ onDecision }: {
  onDecision: (decision: Decision) => Promise<void>;
}) {
  const [status, setStatus] = useState<ApprovalCardStatus>('pending');
  const [error, setError] = useState('');
  const busy = useRef(false);

  async function decide(decision: Decision) {
    if (busy.current) return;
    busy.current = true;
    setStatus('submitting');
    setError('');
    try {
      // Resolve only after your server has authorized and recorded the decision.
      await onDecision(decision);
      setStatus(decision);
    } catch {
      setStatus('pending');
      setError('The decision could not be saved. Check its status before retrying.');
    } finally {
      busy.current = false;
    }
  }

  return (
    <section aria-label="Review the proposed change" className="max-w-lg">
      <ApprovalCard
        title="Apply the proposed copy change?"
        description="Review the wording before recording your decision."
        status={status}
        onApprove={() => { void decide('approved'); }}
        onReject={() => { void decide('rejected'); }}
      >
        <p>Change the button label from “Continue” to “Save draft”.</p>
      </ApprovalCard>
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
