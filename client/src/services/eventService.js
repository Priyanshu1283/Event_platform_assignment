import api from "./api";

export const fetchEvents = (params = "") => api.get(`/events${params}`);
export const importEvent = (id, payload) => api.post(`/events/${id}/import`, payload);
