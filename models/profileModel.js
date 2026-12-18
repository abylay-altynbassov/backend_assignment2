let profiles = [];
let nextId = 1;

function findAll() {
    return profiles;
}

function findById(id) {
    const profile = profiles.find(p => p.id === Number(id));

    if (!profile) {
        throw Object.assign(new Error('Profile not found'), {
            status: 404
        });
    }

    return profile;
}

function create({ name, email, professionalTitle, biography }) {
    const profile = {
        id: nextId++,
        name,
        email,
        professionalTitle,
        biography,
        skills: []
    };

    profiles.push(profile);

    return profile;
}

function update(id, { name, email, professionalTitle, biography }) {
    const profile = findById(id);

    Object.assign(profile, {
        name,
        email,
        professionalTitle,
        biography
    });

    return profile;
}

function remove(id) {
    const profile = findById(id);

    profiles = profiles.filter(p => p.id !== profile.id);
}

function findSkill(profile, skillId) {
    const skill = profile.skills.find(s => s.id === Number(skillId));

    if (!skill) {
        throw Object.assign(new Error('Skill not found'), {
            status: 404
        });
    }

    return skill;
}

function addSkill(id, name) {
    const profile = findById(id);

    const skill = {
        id: nextId++,
        name
    };

    profile.skills.push(skill);

    return skill;
}

function updateSkill(id, skillId, name) {
    const profile = findById(id);
    const skill = findSkill(profile, skillId);

    skill.name = name;

    return skill;
}

function removeSkill(id, skillId) {
    const profile = findById(id);
    const skill = findSkill(profile, skillId);

    profile.skills = profile.skills.filter(s => s.id !== skill.id);
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
    findSkill,
    addSkill,
    updateSkill,
    removeSkill
};