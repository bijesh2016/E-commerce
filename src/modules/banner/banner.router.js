const bannerRouter = require("express").Router()
const bannerCtrl = require("./banner.controller");

// CRUD 
// create 
// read
  // list all admin
  // by id 
  // list for home page 
// update 
// delete 

// /banner
bannerRouter.post('/', bannerCtrl.bannerStore)   // create a banner
bannerRouter.get('/', bannerCtrl.listAllBanners)   // list all banners
bannerRouter.get('/for-home', bannerCtrl.bannersForHome)   // bannerList for home page
bannerRouter.get('/:id', bannerCtrl.bannerDetailById)   // detail by Id
bannerRouter.put("/:id", bannerCtrl.bannerUpdateById)      // update a banner
bannerRouter.delete("/:id", bannerCtrl.bannerDeleteById)      // update a banner
module.exports = bannerRouter