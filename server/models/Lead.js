const mongoose = require("mongoose");


const LeadSchema = new mongoose.Schema(
  {

    name: {
      type: String,
      required: true,
    },


    email: {
      type: String,
    },


    phone: {
      type: String,
    },


    company: {
      type: String,
    },


    status: {
      type: String,
      default: "New",
    },


    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },


    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },


  },
  {
    timestamps: true,
  }
);



module.exports = mongoose.model("Lead", LeadSchema);