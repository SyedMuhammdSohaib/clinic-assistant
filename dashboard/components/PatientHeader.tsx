import Link from "next/link";
import { ageText, fmtNum, phoneText, shortId } from "@/lib/format";
import type { Guardian, Patient } from "@/lib/types";

type Tab = "overview" | "medicines" | "previsit" | "slips";

export function PatientHeader({
  patient,
  active,
  guardians,
  now,
}: {
  patient: Patient;
  active: Tab;
  guardians?: Guardian[];
  now?: Date;
}) {
  const base = `/patients/${encodeURIComponent(patient.id)}`;
  const tabs: { key: Tab; label: string; href: string }[] = [
    { key: "overview", label: "Timeline", href: base },
    { key: "medicines", label: "Medicines and drips", href: `${base}/medicines` },
    { key: "previsit", label: "Pre-visit summary", href: `${base}/previsit` },
    { key: "slips", label: "Prescription slips", href: `${base}/slips` },
  ];
  return (
    <header className="patient-header">
      <div className="patient-head-main">
        <h1>{patient.full_name}</h1>
        <ul className="facts" aria-label="Patient details">
          <li>{ageText(patient.date_of_birth, now)}</li>
          {patient.weight_kg !== null && <li className="num">{fmtNum(patient.weight_kg)} kg</li>}
          <li>
            ID <span className="patient-id">{shortId(patient.id)}</span>
          </li>
          {patient.diagnosis && <li>{patient.diagnosis}</li>}
        </ul>
        {guardians && (
          <p className="muted small">
            {guardians.length === 0
              ? "No parent's number saved yet"
              : guardians
                  .map((g) => `${g.full_name}${g.relation ? ` (${g.relation})` : ""}: ${phoneText(g.phone)}`)
                  .join(" · ")}
          </p>
        )}
      </div>
      <nav className="tabs" aria-label="Patient sections">
        {tabs.map((t) => (
          <Link key={t.key} href={t.href} className="tab" aria-current={t.key === active ? "page" : undefined}>
            {t.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
