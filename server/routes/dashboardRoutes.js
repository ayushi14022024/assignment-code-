const router = require("express").Router();
const controller = require("../controllers/dashboardController");

router.post("/", controller.createDashboard);
router.get("/", controller.getDashboard);

module.exports = router;