const router = require("express").Router();
const controller = require("../controllers/timeOff.controller.js");
const services = require("../services/sync.services.js")

router.post("/request", controller.createRequest);

router.post("/approve/:id", controller.approveRequest);

router.post("/reject/:id", controller.rejectRequest);

module.exports = router;