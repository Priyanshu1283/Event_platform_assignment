const Event = require("../models/Event");
const { markEventImported } = require("../services/importService");

const getEvents = async (req, res) => {
  try {
    const { city, search, startDate, endDate, status } = req.query;
    const query = {};

    if (city) {
      query.city = city;
    }

    if (status) {
      query.status = status;
    } else {
      query.isActive = true;
    }

    if (search) {
      const regex = new RegExp(search, "i");
      query.$or = [
        { title: regex },
        { description: regex },
        { "venue.name": regex },
      ];
    }

    if (startDate || endDate) {
      query.dateTime = {};
      if (startDate) {
        query.dateTime.$gte = new Date(startDate);
      }
      if (endDate) {
        query.dateTime.$lte = new Date(endDate);
      }
    }

    const events = await Event.find(query).sort({ dateTime: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch events" });
  }
};

const importEvent = async (req, res) => {
  try {
    const event = await markEventImported({
      eventId: req.params.id,
      userId: req.user._id,
      notes: req.body?.notes,
    });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    return res.json(event);
  } catch (error) {
    return res.status(500).json({ message: "Failed to import event" });
  }
};

module.exports = { getEvents, importEvent };
