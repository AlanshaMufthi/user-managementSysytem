const express = require('express')
const router = express.Router()
const adminController = require('../controller/adminController')
const adminAuth = require('../middleware/adminAuth')

router.get('/login',adminAuth.isLogin,adminController.loadLogin)
router.post('/login',adminController.verifyLogin)
router.get('/dashboard',adminAuth.checkSession,adminController.loadDashboard)
router.post('/edit-user/:id',adminAuth.checkSession,adminController.editUser)
router.post('/delete-user/:id',adminAuth.checkSession,adminController.deleteUser)
router.post('/add-user',adminAuth.checkSession,adminController.addUser)
router.get('/logout',adminAuth.checkSession,adminController.logout)

module.exports = router