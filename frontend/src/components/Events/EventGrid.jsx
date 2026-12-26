import EventCard from "./EventCard";
import Reveal from "../Reveal";

export default function EventGrid({ events }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event, index) => (
        <Reveal key={event.id} delay={65 * (index % 3)}>
          <EventCard {...event} />
        </Reveal>
      ))}
    </div>
  );
}
