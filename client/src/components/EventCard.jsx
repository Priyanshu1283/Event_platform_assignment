const EventCard = ({ event, onTickets }) => {
  return (
    <div className="flex h-full flex-col rounded-xl border bg-white p-4 shadow-sm">
      {event.imageUrl ? (
        <img
          src={event.imageUrl}
          alt={event.title}
          className="h-40 w-full rounded-lg object-cover"
          loading="lazy"
        />
      ) : (
        <div className="h-40 w-full rounded-lg bg-slate-100" />
      )}
      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="text-lg font-semibold">{event.title}</h3>
        <p className="mt-1 text-sm text-slate-600">
          {event.dateTime ? new Date(event.dateTime).toLocaleString() : "TBA"}
        </p>
        <p className="text-sm text-slate-600">
          {event.venue?.name || "Sydney"} {event.venue?.address ? `• ${event.venue.address}` : ""}
        </p>
        <p className="mt-3 line-clamp-3 text-sm text-slate-700">
          {event.description || "Discover the latest Sydney happenings."}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-slate-500">{event.sourceWebsite}</span>
          <button
            className="rounded-md bg-slate-900 px-3 py-2 text-xs font-semibold text-white"
            onClick={() => onTickets(event)}
          >
            Get Tickets
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
