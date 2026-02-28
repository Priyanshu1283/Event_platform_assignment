import StatusTag from "./StatusTag";

const EventPreview = ({ event }) => {
  if (!event) {
    return (
      <div className="rounded-xl border bg-white p-6 text-sm text-slate-500">
        Select an event to preview details.
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-white p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{event.title}</h3>
        <StatusTag status={event.status} />
      </div>
      <p className="mt-2 text-sm text-slate-600">
        {event.dateTime ? new Date(event.dateTime).toLocaleString() : "TBA"}
      </p>
      <p className="text-sm text-slate-600">
        {event.venue?.name || "Sydney"} {event.venue?.address ? `• ${event.venue.address}` : ""}
      </p>
      <p className="mt-4 text-sm text-slate-700">
        {event.description || "No description available."}
      </p>
      <div className="mt-4 text-xs text-slate-500">
        Source: {event.sourceWebsite}
      </div>
    </div>
  );
};

export default EventPreview;
