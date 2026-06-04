const Category = require('../models/category');
const { multipleMongooseToObject } = require('../util/mongoose');

class CategoryController {

    // GET /categories
    index(req, res, next) {
        Category.find({})
        .then(categories => {
            res.render('category/categories', {
                categories: multipleMongooseToObject(categories)
            });
        })
         .catch(next);
    }

    // GET /categories/create
    create(req, res) {
        res.render('category/create');
    }

    // POST /categories/store
    store(req, res, next) {
        const category = new Category(req.body);
        category.save()
            .then(() => res.redirect('/categories'))
            .catch(next);
    }
    delete(req, res, next) {
        Category.deleteOne({ _id: req.params.id })
            .then(() => res.redirect('/categories'))
            .catch(next);
    }
}

module.exports = new CategoryController();