const router = require("express").Router();
const controller = require("../controllers/appointment.controller");
const auth = require("../middleware/auth");

router.post("/", auth, controller.create);
router.get("/", auth, controller.list);

module.exports = router;

