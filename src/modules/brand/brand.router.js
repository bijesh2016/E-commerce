const brandRouter = require("express").Router()
const brandCtrl = require("./brand.controller");
const loginCheck = require("../../middleware/auth.middleware");
const uploader = require("../../middleware/file-upload.middleware")
const {bodyValidator} = require("../../middleware/request-validator.middleware")
const { UserRoles } = require("../../config/constants");
const { BrandDTO } = require("./brand.validator");
// update 
// delete 
brandRouter.get('/for-home', brandCtrl.brandsForHome)   // brandList for home page
brandRouter.get('/:slug/products', brandCtrl.productsByBrandSlug)   // Products by brand Slug

// /brand
brandRouter.post('/', loginCheck([UserRoles.ADMIN]), uploader().single('image'), bodyValidator(BrandDTO), brandCtrl.brandStore)   // create a brand
brandRouter.get("/", loginCheck([UserRoles.ADMIN]), brandCtrl.listAllBrands);   // list all brands

brandRouter.get("/:id", loginCheck([UserRoles.ADMIN]), brandCtrl.brandDetailById);   // detail by Id
brandRouter.put("/:id", loginCheck([UserRoles.ADMIN]), uploader().single('image'), bodyValidator(BrandDTO),  brandCtrl.brandUpdateById);      // update a brand
brandRouter.delete("/:id", loginCheck([UserRoles.ADMIN]), brandCtrl.brandDeleteById);      // update a brand
module.exports = brandRouter