const journalService = require('../services/journal.service');
const { sendSuccess, sendError } = require('../utils/response');

exports.getEntries = async (req, res) => {
    try {
        const entries = await journalService.getEntries(req.user);
        return sendSuccess(res, entries);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.createEntry = async (req, res) => {
    try {
        // req.body contains { title, content, mood }
        const entry = await journalService.createEntry(req.user, req.body);
        return sendSuccess(res, entry, 201);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.updateEntry = async (req, res) => {
    try {
        const entry = await journalService.updateEntry(req.user, req.params.id, req.body);
        return sendSuccess(res, entry);
    } catch (err) {
        return sendError(res, err);
    }
};

exports.deleteEntry = async (req, res) => {
    try {
        const result = await journalService.deleteEntry(req.user, req.params.id);
        return sendSuccess(res, result);
    } catch (err) {
        return sendError(res, err);
    }
};
