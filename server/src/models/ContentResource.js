const mongoose = require('mongoose');

const ContentResourceSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        type: { type: String, enum: ['article', 'video', 'exercise'], default: 'article' },
        url: { type: String },
        body: { type: String },
        tags: [{ type: String }],
        isActive: { type: Boolean, default: true }
    },
    { timestamps: true }
);

const ContentResource = mongoose.model('ContentResource', ContentResourceSchema);
module.exports = ContentResource;
