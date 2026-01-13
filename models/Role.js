const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
    title: String,
    url: String
});

const TopicSchema = new mongoose.Schema({
    title: String,
    content: String,
    resources: [ResourceSchema]
});

const RoleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    icon: String,
    salary: String,
    topics: [TopicSchema]
}, { timestamps: true });

module.exports = mongoose.model('Role', RoleSchema);
