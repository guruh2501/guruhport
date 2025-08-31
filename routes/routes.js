const express = require(`express`);
const { homeController, contactUserController } = require(`../controllers/homeController.js`);
const routes = express.Router();

routes.get(`/`, homeController);
routes.post(`/`, contactUserController);

module.exports = routes;
