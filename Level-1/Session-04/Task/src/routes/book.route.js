const router = require("express").Router();
const controller = require("../controllers/book.controller");

router.get("/:id", controller.getOne);
router.post('/' , controller.createBook);
router.get('/' , controller.getAll);
router.put('/:id' , controller.updateBook);
router.delete('/:id' , controller.deleteBook);
//TODO: Add the missing endpoints.

module.exports = router;
