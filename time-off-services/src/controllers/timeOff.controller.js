const service = require("../services/timeOff.services.js");

exports.createRequest = async (req, res) => {
  try {
    const result = await service.createTimeOffRequest(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


exports.approveRequest = async (req, res) => {
  try {
    const result = await service.approveRequest(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err });
  }
};

exports.rejectRequest = async (req, res) => {
  try {
    const result = await service.rejectRequest(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};