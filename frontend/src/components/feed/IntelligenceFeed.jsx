import EventCard from "./EventCard";

export default function IntelligenceFeed({ events = [] }) {
  if (!events.length) {
    return <p className="text-sm text-ink-500">No events to display.</p>;
  }
  return (
    <div className="space-y-3">
      {events.map((e) => (
        <EventCard key={e.id} event={e} />
      ))}
    </div>
  );
}