import StatusTag from "./StatusTag";

const EventTable = ({ events, onSelect, selectedId, onImport }) => {
  return (
    <div className="overflow-hidden rounded-xl border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Venue</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Source</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr
              key={event._id}
              className={`border-t hover:bg-slate-50 ${
                selectedId === event._id ? "bg-slate-50" : ""
              }`}
              onClick={() => onSelect(event)}
            >
              <td className="px-4 py-3 font-medium">{event.title}</td>
              <td className="px-4 py-3 text-slate-600">
                {event.dateTime ? new Date(event.dateTime).toLocaleString() : "TBA"}
              </td>
              <td className="px-4 py-3 text-slate-600">
                {event.venue?.name || "Sydney"}
              </td>
              <td className="px-4 py-3">
                <StatusTag status={event.status} />
              </td>
              <td className="px-4 py-3 text-slate-600">
                {event.sourceWebsite}
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  className="rounded-md border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    onImport(event);
                  }}
                >
                  Import to platform
                </button>
              </td>
            </tr>
          ))}
          {!events.length ? (
            <tr>
              <td className="px-4 py-6 text-center text-slate-500" colSpan="6">
                No events match your filters.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
};

export default EventTable;
