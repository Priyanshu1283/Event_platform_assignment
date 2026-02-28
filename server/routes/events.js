const express = require("express");
const { getEvents, importEvent } = require("../controllers/eventController");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.get("/", getEvents);
router.post("/:id/import", requireAuth, importEvent);

module.exports = router;
