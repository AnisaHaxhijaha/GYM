const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    mobileNo: {
        type: String,
    },
    address: {
        type: String,
    },
    membership: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'membership',
        required: true
    },
    gym: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'gym',
        required: true
    },
    profilePic: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        default: "Active"
    },
    lastPayment: {
        type: Date,
        default: new Date()
    },
    nextBillData: {
        type: Date,
        required: true
    }
},{timestamps:true});

const Member = mongoose.model("Member", memberSchema);
module.exports = Member;
