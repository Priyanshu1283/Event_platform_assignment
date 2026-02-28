const EmailOptin = require("../models/EmailOptin");

const createOptin = async (req, res) => {
  try {
    const { email, consent, eventId } = req.body;

    if (!email || !eventId || consent !== true) {
      return res.status(400).json({ message: "Invalid opt-in payload" });
    }

    const optin = await EmailOptin.create({
      email,
      consent,
      eventId,
    });

    return res.status(201).json(optin);
  } catch (error) {
    return res.status(500).json({ message: "Failed to save opt-in" });
  }
};

module.exports = { createOptin };
