const express = require("express");
const router = express.Router();
const adminController = require("../Controllers/adminController");
const multer = require('multer');
const path = require('path');
const nodemailer = require("nodemailer")

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Images only (jpeg, jpg, png)!'));
    }
  }
});


// Routes

router.get('/adminRoute', adminController.adminPage);
router.get('/viewUser/:id', adminController.viewUser);
router.get('/editUser/:id', adminController.editUser);
router.put('/editUser/:id', adminController.editUser_post);
router.get('/searchUsers', adminController.searchUsersPage);
router.post('/searchUsers', adminController.searchUsers_post);
router.delete('/deleteUser/:id', adminController.deletePage);
router.post('/suspendUser/:id', adminController.suspendUser);

// all admin deposit routes

router.get('/allFunding', adminController.getAllDepositsPage);
router.get('/edit-deposit/:id', adminController.editDepositPage);
router.post('/edit-deposit/:id', adminController.updateDeposit);
router.post('/delete-deposit/:id', adminController.deleteDeposit);

// *****************all withdrawal routes ************************//

router.get('/allWidthdrawals', adminController.getWithdrawals);

// Edit withdrawal (render form)
router.get('/withdrawals-edit/:id', adminController.editWithdrawalPage);

// Update withdrawal
router.post('/withdrawals-edit/:id', adminController.editWithdrawal);

// Delete withdrawal
router.post('/withdrawals-delete/:id', adminController.deleteWithdrawal);

// *********************All Affiliate Route ****************************//


router.get('/all-affiliates', adminController.allAffiliates);
// router.get('/viewAffiliate/:id', adminController.viewAffiliate);
router.delete('/deleteAffiliate/:id', adminController.deleteAffiliate);

// admin Copytrade routes
router.get('/all-copytrades',  adminController.getAllCopyTradesPage);
router.get('/add-copytrader',  adminController.addCopyTradePage);
router.post('/add-copytrader',  upload.single('traderImage'), adminController.addCopyTrade_post);
router.get('/edit-copytrade/:id',  adminController.editCopyTradePage);
router.post('/edit-copytrader/:id',  upload.single('traderImage'), adminController.updateCopyTrade);
router.post('/delete-copytrade/:id',  adminController.deleteCopyTrade);

// New routes for user copy trades
router.get('/user-copytrades',  adminController.getAllUserCopyTradesPage);
router.get('/edit-user-copytrade/:id',  adminController.editUserCopyTradePage);
router.post('/edit-user-copytrade/:id',  adminController.updateUserCopyTrade);
router.post('/delete-user-copytrade/:id',  adminController.deleteUserCopyTrade);

// **********************************All Wallet Routes *****************************//

router.get('/all-wallets', adminController.getAllWalletsPage);
router.get('/add-wallet', adminController.addWalletPage);
router.post('/add-wallet', upload.fields([
    { name: 'btc_image', maxCount: 1 },
    { name: 'eth_image', maxCount: 1 },
    { name: 'usdt_image', maxCount: 1 },
    { name: 'cashapp_image', maxCount: 1 },
    { name: 'paypal_image', maxCount: 1 }
]), adminController.addWallet_post);
router.get('/edit-wallet/:id', adminController.editWalletPage);
router.post('/edit-wallet/:id', upload.fields([
    { name: 'btc_image', maxCount: 1 },
    { name: 'eth_image', maxCount: 1 },
    { name: 'usdt_image', maxCount: 1 },
    { name: 'cashapp_image', maxCount: 1 },
    { name: 'paypal_image', maxCount: 1 }
]), adminController.updateWallet);
router.post('/delete-wallet/:id', adminController.deleteWallet);

// ********************* All verification admin Route

router.get('/allVerify', adminController.getAllVerifications);
router.get('/allVerify/:id', adminController.viewVerification);
router.delete('/verify-delete/:id', adminController.deleteVerification);


// ************************************All Upgrade Admin Route *************************************//

router.get('/all-accountUpgrade',  adminController.allUpgrades);
router.get('/all-accountUpgrade/:id',  adminController.viewUpgrades);
router.delete('/upgrade-delete/:id',  adminController.deleteUpgrade);

// ****************************************All Signal Admin Route ***********************************//

router.get("/all-signal", adminController.getAllSignals); // Fetch all signals
router.get("/all-signal/:id", adminController.viewSignal); // View single signal
router.delete("/delete-signals/:id", adminController.deleteSignal); // Delete signal

// ***************************************All Livetrade Admin Route **********************************//

router.get('/all-livetrade', adminController.getAllTrades);
router.get('/trades-view/:id',  adminController.viewTrade);
router.get('/trades-edit/:id',  adminController.editTrade);
router.post('/trades-edit/:id',  adminController.updateTrade);
router.post('/trades-delete/:id',  adminController.deleteTrade);

// *******************************ALL StockTrade Amin Route ******************************************//

router.get('/all-tradestock', adminController.getAllStockTrades);
router.get('/stocktrades/:id', adminController.viewStockTrade);
router.post('/stocktrades-edit/:id', adminController.editStockTrade);
router.post('/stocktrades-delete/:id', adminController.deleteStockTrade);


module.exports = router;