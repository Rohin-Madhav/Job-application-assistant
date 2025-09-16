const router = require("express").Router();
const jaaControllers = require("../controllers/jaaControllers");
const auth = require("../middilware/authMiddileware");

router.post("/register", jaaControllers.registerUser);
router.post("/login", jaaControllers.loginUser);
router.get("/profile", auth, jaaControllers.getProfiles);
router.post("/profile", jaaControllers.createProfile);
router.put("/profile/:id", jaaControllers.updateProfile);

module.exports = router;
