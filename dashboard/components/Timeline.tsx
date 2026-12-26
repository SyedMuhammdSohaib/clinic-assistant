import { VerifiedBadge } from "@/components/Badge";
import { fmtDateTime } from "@/lib/format";
import type { EventType, TimelineRow } from "@/lib/types";

type Action = (formData: FormData) => Promise<void>;

const TITLE: Record<EventType, string> = {
  seizure: "Seizure",
  medicine_change: "Medicine change",
  iv_drip: "IV drip",
  hospital_visit: "Hospital visit",
};

export function Timeline({ rows, patientId, verify }: { rows: TimelineRow[]; patientId: string; verify: Action }) {
  return (
    <section className="card stack-sm" aria-label="Timeline">
      <div className="row-between">
        <h2>Everything that happened, newest first</h2>
        <div className="legend" aria-label="Markers">
          <span><span className="marker marker-seizure" aria-hidden="true" />Seizure</span>
          <span><span className="marker marker-medicine_change" aria-hidden="true" />Medicine change</span>
          <span><span className="marker marker-iv_drip" aria-hidden="true" />IV drip</span>
          <span><span className="marker marker-hospital_visit" aria-hidden="true" />Hospital visit</span>
        </div>
      </div>
      {rows.length === 0 ? (
        <p className="empty">Nothing logged yet. Entries from the parent app and the API appear here.</p>
      ) : (
        <ol className="timeline">
          {rows.map((r) => (
            <li key={`${r.event_type}-${r.row_id}`} className={`timeline-row timeline-${r.event_type}`}>
              <span className="timeline-time num">{fmtDateTime(r.happened_at)}</span>
              <span className={`marker marker-${r.event_type}`} aria-hidden="true" />
              <div className="stack-xs grow">
                <strong>{TITLE[r.event_type] ?? r.event_type}</strong>
                <span className="muted">{r.summary}</span>
              </div>
              <div className="timeline-actions">
                <VerifiedBadge verified={r.verified_by_doctor} />
                {!r.verified_by_doctor && (
                  <form action={verify}>
                    <input type="hidden" name="patient_id" value={patientId} />
                    <input type="hidden" name="kind" value={r.verify_kind} />
                    <input type="hidden" name="row_id" value={r.row_id} />
                    <button type="submit" className="btn btn-small btn-quiet">Verify</button>
                  </form>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
