const express = require("express");
const router = express.Router();
const { getAllServices, getServiceById} = require("../services/serviceService");

router.get("/", async (req, res) => {
  try {
    const data = await getAllServices(req.query.tag);
    res.status(200).json({ success: true, count: data.length, data });
  } catch (err) {
    console.error("[GET /api/services]", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch services" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: "Invalid ID" });
    }

    const data = await getServiceById(id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }

    res.status(200).json({ success: true, data });
  } catch (err) {
    console.error("[GET /api/services/:id]", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch service" });
  }
});

module.exports = router;