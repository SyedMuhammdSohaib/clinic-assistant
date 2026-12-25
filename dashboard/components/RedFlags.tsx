import { fmtDateTime } from "@/lib/format";
import type { RedFlag } from "@/lib/types";

type Action = (formData: FormData) => Promise<void>;

export function RedFlags({ flags, patientId, markSeen }: { flags: RedFlag[]; patientId: string; markSeen: Action }) {
  if (flags.length === 0) return null;
  return (
    <section aria-label="Red flags" className="stack-sm">
      {flags.map((f) => (
        <div key={f.id} className="alert">
          <svg className="icon alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01" />
          </svg>
          <div className="stack-xs grow">
            <strong>Red flag: {f.rule_name ?? "Rule"}</strong>
            <span>
              {fmtDateTime(f.triggered_at)}
              {f.trigger_text ? ` · ${f.trigger_text}` : ""}. The parent was shown the emergency message.
            </span>
          </div>
          <form action={markSeen}>
            <input type="hidden" name="patient_id" value={patientId} />
            <input type="hidden" name="event_id" value={f.id} />
            <button type="submit" className="btn btn-alert">Mark as seen</button>
          </form>
        </div>
      ))}
    </section>
  );
}
