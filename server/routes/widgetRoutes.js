const router = require("express").Router();
const controller = require("../controllers/widgetController");

router.get("/", controller.getWidgets);
router.post("/", controller.createWidget);

router.get("/bar", controller.barData);
router.get("/line", controller.lineData);
router.get("/scatter", controller.scatterData);
router.get("/tree", controller.treeData);

module.exports = router;