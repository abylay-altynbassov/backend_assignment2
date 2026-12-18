const express = require('express');

const controller = require('../controllers/profileController');

const {
    validateProfile,
    validateSkill
} = require('../middleware/validation');

const router = express.Router();

router.get('/', controller.list);
router.get('/:id', controller.getOne);
router.post('/', validateProfile, controller.create);
router.put('/:id', validateProfile, controller.update);
router.delete('/:id', controller.remove);

router.get('/:id/skills', controller.listSkills);
router.get('/:id/skills/:skillId', controller.getSkill);
router.post('/:id/skills', validateSkill, controller.addSkill);
router.put('/:id/skills/:skillId', validateSkill, controller.updateSkill);
router.delete('/:id/skills/:skillId', controller.removeSkill);

module.exports = router;