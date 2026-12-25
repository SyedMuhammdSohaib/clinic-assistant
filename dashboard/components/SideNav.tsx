"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "@/components/ThemeSwitch";

function Icon({ d }: { d: string }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}
const PEOPLE = "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8";
const PLUS = "M12 5v14M5 12h14";

export function SideNav() {
  const path = usePathname() ?? "/";
  const onNew = path === "/patients/new";
  const onPatients = !onNew && (path === "/" || path.startsWith("/patients/") || path.startsWith("/search"));
  return (
    <nav className="sidebar" aria-label="Main">
      <Link href="/" className="brand">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12h4l2-5 4 10 2-5h6" />
          </svg>
        </span>
        <span className="brand-text">
          <span className="brand-name">Clinic dashboard</span>
          <span className="brand-sub">Child neurology</span>
        </span>
      </Link>
      <form action="/search" method="get" className="side-search" role="search">
        <label htmlFor="side-q" className="side-label">Patient ID, name or phone</label>
        <div className="side-search-row">
          <input id="side-q" name="q" type="search" placeholder="e.g. 07D8D77E" autoComplete="off" required />
          <button type="submit" className="btn btn-small">Open</button>
        </div>
      </form>
      <div className="side-links">
        <Link href="/" className="side-link" aria-current={onPatients ? "page" : undefined}>
          <Icon d={PEOPLE} />Patients
        </Link>
        <Link href="/patients/new" className="side-link" aria-current={onNew ? "page" : undefined}>
          <Icon d={PLUS} />Add patient
        </Link>
      </div>
      <div className="side-foot">
        <ThemeSwitch />
        <a href="http://127.0.0.1:8000/docs" className="side-docs" target="_blank" rel="noreferrer">
          API docs (add data)
        </a>
      </div>
    </nav>
  );
}
