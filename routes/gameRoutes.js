const express = require("express");
const router = express.Router();
const controller = require("../controllers/gameController");

router.post("/game", controller.createGame);               
router.get("/game/:id/guess", controller.guessNumber);   
router.put("/game/:id/reset", controller.resetGame);
router.delete("/game/:id", controller.deleteGame);

module.exports = router;
