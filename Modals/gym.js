const mongoose = require("mongoose");

const gymSchema = mongoose.Schema({
    email: {
        type: String,
        required: true,
    },
    userName: {
        type: String,
        required: true,
    },
    password: {           // <--- shtohet fushë password
        type: String,
        required: true,
    },
    profilePic: {
        type: String,
        required: true,
    },
    gymName: {
        type: String,
        required: true,
    },
    resetPasswordToken: {
        type: String,
    },
    resetPasswordExpires: {
        type: Date,
    }
}, { timestamps: true });

const Gym = mongoose.model("Gym", gymSchema); // Capital letter preferohet
module.exports = Gym;
