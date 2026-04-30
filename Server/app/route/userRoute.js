const express = require('express')
const user = require('../controller/user')
const authCheck = require('../middleware/authMiddleware')

const router = express.Router()

router.post("/signup", user.signup)
router.post("/login", user.login)
router.get("/dashboard", authCheck, user.dashboard)

module.exports = router