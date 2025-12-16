const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true, index: true },
        passwordHash: { type: String, required: true },
        role: {
            type: String,
            enum: ['student', 'counselor', 'admin'],
            default: 'student'
        },
        department: { type: String },
        year: { type: String },
        section: { type: String },
        consentForAlerts: { type: Boolean, default: true },
        resetPasswordOtp: { type: String },
        resetPasswordExpires: { type: Date }
    },
    { timestamps: true }
);

const User = mongoose.model('User', UserSchema);
module.exports = User;
