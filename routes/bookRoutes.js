const express = require("express");
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/bookController");
const router = express.Router();

router.get("/", controller.getBooks);
router.get("/:id", controller.getBookById);
router.post("/", auth, controller.createBook);
router.put("/:id", auth, controller.updateBook);
router.delete("/:id", auth, controller.deleteBook);

module.exports = router;

