const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const Lead = require("../models/Lead");

// Get All Leads
router.get("/", authMiddleware, async (req, res) => {
  try {
    const leads = await Lead.find()
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add Lead
router.post("/", authMiddleware, async (req, res) => {
  try {
    const lead = await Lead.create({
      ...req.body,
      createdBy: req.user.id,
    });

    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update Lead
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete Lead
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);

    res.json({
      message: "Lead Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;