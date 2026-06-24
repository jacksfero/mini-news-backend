const newsService = require(
  "../services/news.service"
);

exports.createNews =
  async (req, res) => {
    try {
      const {
        headline,
        content,
      } = req.body;

      const news =
        await newsService.createNews(
          {
            headline,
            content,
          }
        );

      return res.status(201).json({
        success: true,
        data: news,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

exports.getNews =
  async (req, res) => {
    try {
      const keyword =
        req.query.keyword;

      const news =
        await newsService.getNews(
          keyword
        );

      return res.json({
        success: true,
        data: news,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };