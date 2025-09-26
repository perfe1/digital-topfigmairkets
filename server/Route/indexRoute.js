const express = require("express")

const router = express.Router()

const indexController = require("../Controllers/userController")
const { loginAdmin_post} = require("../Controllers/adminController")

router.get("/", indexController.indexPage)

router.get("/about",indexController.aboutPage)

router.get("/contact", indexController.contactPage)

router.get("/terms", indexController.termsPage)

router.get("/privacy",indexController.privacyPage)

router.get("/signup", indexController.registerPage)

router.post("/signup", indexController.registerPage_post)

// router.get('/verify-email', indexController.verifyEmail);

router.get("/signin", indexController.loginPage)

router.post("/signin", indexController.loginPage_post)

router.get("/loginAdminse", indexController.loginAdmin)

router.post('/loginAdminse', loginAdmin_post)

router.get('/logout', indexController.logout_get)




module.exports = router