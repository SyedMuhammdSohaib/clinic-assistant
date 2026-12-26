import Link from "next/link";
import { ageText, fmtNum, shortId } from "@/lib/format";
import type { PatientListItem } from "@/lib/types";

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

// Red flags first, then open parent questions, then everyone else; each group by name.
function groups(patients: PatientListItem[]) {
  const byName = (a: PatientListItem, b: PatientListItem) => a.full_name.localeCompare(b.full_name);
  const flagged = patients.filter((p) => p.unseen_red_flags > 0).sort((a, b) => b.unseen_red_flags - a.unseen_red_flags || byName(a, b));
  const asking = patients.filter((p) => p.unseen_red_flags === 0 && (p.open_questions ?? 0) > 0).sort(byName);
  const rest = patients.filter((p) => p.unseen_red_flags === 0 && (p.open_questions ?? 0) === 0).sort(byName);
  return [
    { key: "flag", title: "Red flags to review", list: flagged },
    { key: "ask", title: "Questions waiting for you", list: asking },
    { key: "rest", title: flagged.length || asking.length ? "Everyone else" : "All patients", list: rest },
  ].filter((g) => g.list.length > 0);
}

export function PatientList({ patients, now }: { patients: PatientListItem[]; now?: Date }) {
  if (patients.length === 0) {
    return (
      <div className="card stack-sm">
        <h2>No patients yet</h2>
        <p className="muted">
          Use <Link href="/patients/new">Add patient</Link> to add the first child.
        </p>
      </div>
    );
  }
  return (
    <div className="stack-lg">
      {groups(patients).map((g) => (
        <section key={g.key} className="stack-sm" aria-labelledby={`group-${g.key}`}>
          <h2 id={`group-${g.key}`} className="group-title">
            {g.title} <span className="muted num">({g.list.length})</span>
          </h2>
          <ul className="patient-list">
            {g.list.map((p) => {
              const flags = p.unseen_red_flags;
              const questions = p.open_questions ?? 0;
              return (
                <li key={p.id}>
                  <Link
                    href={`/patients/${encodeURIComponent(p.id)}`}
                    className={flags > 0 ? "patient-card patient-card-flag" : questions > 0 ? "patient-card patient-card-ask" : "patient-card"}
                  >
                    <div className="stack-xs grow">
                      <strong className="patient-name">{p.full_name}</strong>
                      <span className="muted small num">
                        {ageText(p.date_of_birth, now)}
                        {p.weight_kg !== null ? ` · ${fmtNum(p.weight_kg)} kg` : ""}
                      </span>
                      <span className="muted small">ID <span className="patient-id">{shortId(p.id)}</span></span>
                    </div>
                    <span className="badges">
                      {flags > 0 && (
                        <span className="badge badge-alert">
                          <svg className="icon badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 3 2 20h20z" /><path d="M12 10v4M12 17h.01" />
                          </svg>
                          {plural(flags, "red flag")}
                        </span>
                      )}
                      {questions > 0 && <span className="badge badge-warn">{plural(questions, "question")}</span>}
                      {flags === 0 && questions === 0 && <span className="badge badge-muted">Nothing waiting</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
