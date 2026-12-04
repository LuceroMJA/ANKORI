const news = require("../data/mockNews");

function getAllNews() {
  return news;
}

function getNewsByTicker(ticker) {
  return news.filter(
    item => item.ticker.toLowerCase() === ticker.toLowerCase()
  );
}

module.exports = {
  getAllNews,
  getNewsByTicker
};