import { useEffect, useState } from "react";
import api from "../services/api";
import EventCard from "../components/EventCard";
import TicketModal from "../components/TicketModal";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const response = await api.get("/events");
      setEvents(response.data);
    } catch (error) {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleOptin = async (payload) => {
    await api.post("/optin", payload);
  };

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Sydney Events</h1>
          <p className="mt-2 text-sm text-slate-600">
            Curated from trusted Sydney event sources. Updated every 6 hours.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="mt-10 text-slate-600">Loading events...</div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event._id}
              event={event}
              onTickets={setSelectedEvent}
            />
          ))}
        </div>
      )}

      {selectedEvent ? (
        <TicketModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onSubmit={handleOptin}
        />
      ) : null}
    </main>
  );
};

export default Home;
