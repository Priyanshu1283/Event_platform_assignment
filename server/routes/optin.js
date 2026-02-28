const express = require("express");
const { createOptin } = require("../controllers/optinController");

const router = express.Router();

router.post("/", createOptin);

module.exports = router;
