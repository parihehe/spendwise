const router = require('express').Router();
const c = require('../controllers/expenseController');
const { validateId, validateCreate, validateUpdate } = require('../middleware/validate');

router.get('/', c.list);
router.get('/summary', c.summary); // must stay above '/:id'
router.post('/', validateCreate, c.create);
router.get('/:id', validateId, c.getOne);
router.put('/:id', validateUpdate, c.update);
router.delete('/:id', validateId, c.remove);

module.exports = router;
