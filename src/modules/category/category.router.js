const categoryRouter = require("express").Router()
const categoryCtrl = require("./category.controller");
const loginCheck = require("../../middleware/auth.middleware");
const uploader = require("../../middleware/file-upload.middleware")
const {bodyValidator} = require("../../middleware/request-validator.middleware")
const { UserRoles } = require("../../config/constants");
const { CategoryDTO } = require("./category.validator");
// update 
// delete 
categoryRouter.get('/for-home', categoryCtrl.categoriesForHome)   // categoryList for home page
categoryRouter.get('/:slug/products', categoryCtrl.productsByCategorySlug)   // Products by category Slug

// /category
categoryRouter.post('/', loginCheck([UserRoles.ADMIN]), uploader().single('image'), bodyValidator(CategoryDTO), categoryCtrl.categoryStore)   // create a category
categoryRouter.get("/", loginCheck([UserRoles.ADMIN]), categoryCtrl.listAllCategories);   // list all categories

categoryRouter.get("/:id", loginCheck([UserRoles.ADMIN]), categoryCtrl.categoryDetailById);   // detail by Id
categoryRouter.put("/:id", loginCheck([UserRoles.ADMIN]), uploader().single('image'), bodyValidator(CategoryDTO),  categoryCtrl.categoryUpdateById);      // update a category
categoryRouter.delete("/:id", loginCheck([UserRoles.ADMIN]), categoryCtrl.categoryDeleteById);      // update a category
module.exports = categoryRouter