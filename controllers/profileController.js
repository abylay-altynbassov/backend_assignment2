const Profile = require('../models/profileModel');

function list(req, res) {
    res.json(Profile.findAll());
}

function getOne(req, res) {
    res.json(Profile.findById(req.params.id));
}

function create(req, res) {
    const profile = Profile.create(req.body);

    res.status(201).json(profile);
}

function update(req, res) {
    const profile = Profile.update(req.params.id, req.body);

    res.json(profile);
}

function remove(req, res) {
    Profile.remove(req.params.id);

    res.json({ message: 'Profile deleted' });
}

function listSkills(req, res) {
    const profile = Profile.findById(req.params.id);

    res.json(profile.skills);
}

function getSkill(req, res) {
    const profile = Profile.findById(req.params.id);

    res.json(Profile.findSkill(profile, req.params.skillId));
}

function addSkill(req, res) {
    const skill = Profile.addSkill(req.params.id, req.body.name);

    res.status(201).json(skill);
}

function updateSkill(req, res) {
    const { id, skillId } = req.params;

    res.json(Profile.updateSkill(id, skillId, req.body.name));
}

function removeSkill(req, res) {
    const { id, skillId } = req.params;

    Profile.removeSkill(id, skillId);

    res.json({ message: 'Skill deleted' });
}

module.exports = {
    list,
    getOne,
    create,
    update,
    remove,
    listSkills,
    getSkill,
    addSkill,
    updateSkill,
    removeSkill
};