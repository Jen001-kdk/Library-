var express = require("express");

const {
  createUserController,
  getUserController,
  loginHandleController,
  updateProfileMeController,
  viewMyProfileController,
  viewProfileofUserController,
  getUserListController,
} = require("../controller/userController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { uploadMiddleware } = require("../middleware/FileHandleMiddleware");
var router = express.Router();

/* GET users listing. */
router.get("/", function (req,res) {
  res.json({
    message: "User Controller is working",
  });
});

router.post("/", loginHandleController);

router.get("/list",  getUserListController);
router.post("/create", createUserController);


// profile

router.put(
  "/profile",
   validateTokenMiddleware,
   uploadMiddleware("profileImg"), updateProfileMeController);

router.get("/profile/me", validateTokenMiddleware, viewMyProfileController);
router.get(
  "/profile/:id",
  validateTokenMiddleware,
  viewProfileofUserController,
)
module.exports = router;
