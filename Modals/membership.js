const mongoose = require("mongoose");

const MembershipSchema = new mongoose.Schema({
    months: {
        type: Number,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    gym: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Gym",
        required: true
    }
},{timestamps:true});

const Membership = mongoose.model("Membership", MembershipSchema);
module.exports = Membership;
