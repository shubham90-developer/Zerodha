const router = require("express").Router();
const {
  allHoldings,
  allPositions,
  Orders,
} = require("../Controllers/dashControllers");

router.get("/allHoldings", allHoldings);
router.get("/allPositions", allPositions);
router.post("/newOrder", Orders);

module.exports = router;
