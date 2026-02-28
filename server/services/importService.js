const Event = require("../models/Event");

const markEventImported = async ({ eventId, userId, notes }) => {
  const event = await Event.findById(eventId);
  if (!event) {
    return null;
  }

  event.status = "imported";
  event.importedAt = new Date();
  event.importedBy = userId;
  event.importNotes = notes || "";
  event.isActive = true;
  await event.save();

  return event;
};

module.exports = { markEventImported };
