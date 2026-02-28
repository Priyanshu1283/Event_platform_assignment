import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import Filters from "../components/Filters";
import EventTable from "../components/EventTable";
import EventPreview from "../components/EventPreview";

const Dashboard = () => {
  const [events, setEvents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: "",
    search: "",
    startDate: "",
    endDate: "",
  });

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.city) params.append("city", filters.city);
    if (filters.search) params.append("search", filters.search);
    if (filters.startDate) params.append("startDate", filters.startDate);
    if (filters.endDate) params.append("endDate", filters.endDate);
    return params.toString();
  }, [filters]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/events?${queryString}`);
      setEvents(response.data);
      if (response.data.length) {
        setSelected(response.data[0]);
      }
    } catch (error) {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [queryString]);

  const handleImport = async (event) => {
    await api.post(`/events/${event._id}/import`, { notes: "Imported from dashboard" });
    fetchEvents();
  };

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Event Dashboard</h1>
          <p className="mt-2 text-sm text-slate-600">
            Review new and updated events before importing.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <Filters filters={filters} onChange={setFilters} />
      </div>

      {loading ? (
        <div className="mt-6 text-slate-600">Loading events...</div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <EventTable
            events={events}
            selectedId={selected?._id}
            onSelect={setSelected}
            onImport={handleImport}
          />
          <EventPreview event={selected} />
        </div>
      )}
    </main>
  );
};

export default Dashboard;
