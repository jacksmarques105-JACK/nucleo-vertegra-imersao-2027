"use client";

import { useState } from "react";
import Link from "next/link";
import { calendarEvents } from "@/lib/content";

const filters = ["Todos", "Planejamento", "Gestão ambiental"] as const;

export function CalendarList() {
  const [filter, setFilter] = useState<string>("Todos");
  const events = calendarEvents.filter(event => filter === "Todos" || event.category === filter);
  return <>
    <div className="calendar-filters" role="group" aria-label="Filtrar agenda por tema">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} className={filter === item ? "filter-button active" : "filter-button"} onClick={() => setFilter(item)}>{item}</button>)}</div>
    <p className="sr-only" role="status">{events.length} {events.length === 1 ? "encontro encontrado" : "encontros encontrados"}.</p>
    <div className="calendar-list">{events.map(event => <article key={event.id} className="calendar-event"><div className="calendar-date"><span>{event.month}</span><strong>{event.day}</strong><span>2027</span></div><div className="calendar-info"><div className="calendar-event-meta"><span className="micro-label">{event.category}</span><span className="event-status">{event.status}</span></div><h2>{event.title}</h2><p>{event.description}</p><span className="calendar-detail">{event.details}</span></div><div className="calendar-event-action"><strong>{event.price}</strong>{event.href.startsWith("/") ? <Link className="button button-dark button-small" href={event.href}>{event.action}</Link> : <a className="button button-dark button-small" href={event.href} target="_blank" rel="noopener noreferrer">{event.action}<span className="sr-only"> (abre em nova aba)</span></a>}</div></article>)}</div>
  </>;
}
