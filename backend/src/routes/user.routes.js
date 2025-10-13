import { registerUser,
      loginUser,
      logoutUser, 
      changeCurrentPassword, 
      getCurrentUser, 
      deleteUser, 
      updateAccountDetails, 
      refreshAccessToken, 
      resetPassword
    } from "../controllers/user.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import {Router} from "express"

const router = Router()

router.route("/register-user").post(registerUser)
router.route("/login").post(loginUser)

router.route("/logout").post(verifyJWT , logoutUser)
router.route("/change-password").patch(verifyJWT, changeCurrentPassword)
router.route("/current-user").get(verifyJWT, getCurrentUser)
router.route("/update-account").patch(verifyJWT , updateAccountDetails)
router.route("/delete-account").delete(verifyJWT , deleteUser)

router.route("/refresh-token").post(refreshAccessToken)
router.route("/reset-password").patch(resetPassword)

export default router