const express = require(
  "express"
);

const router =
  express.Router();

const {
  createNews,
  getNews,
} = require(
  "../controller/news.controller"
);

router.post(
  "/news",
  createNews
);

router.get(
  "/news",
  getNews
);

module.exports = router;