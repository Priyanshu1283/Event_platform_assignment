const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const normalizeText = (value) => {
  if (!value) return "";
  return value.replace(/\s+/g, " ").trim();
};

const normalizeVenue = (venue) => ({
  name: normalizeText(venue?.name),
  address: normalizeText(venue?.address),
});

const normalizeDate = (dateValue) => {
  if (!dateValue) return null;
  const date = new Date(dateValue);
  return Number.isNaN(date.getTime()) ? null : date;
};

const hasEventChanged = (existing, incoming) => {
  const existingVenue = normalizeVenue(existing.venue);
  const incomingVenue = normalizeVenue(incoming.venue);

  const existingDate = existing.dateTime
    ? new Date(existing.dateTime).toISOString()
    : "";
  const incomingDate = incoming.dateTime
    ? new Date(incoming.dateTime).toISOString()
    : "";

  return (
    normalizeText(existing.title) !== normalizeText(incoming.title) ||
    existingDate !== incomingDate ||
    normalizeText(existingVenue.name) !== normalizeText(incomingVenue.name) ||
    normalizeText(existingVenue.address) !==
      normalizeText(incomingVenue.address) ||
    normalizeText(existing.description) !== normalizeText(incoming.description)
  );
};

module.exports = {
  delay,
  normalizeText,
  normalizeVenue,
  normalizeDate,
  hasEventChanged,
};
