const News = require(
  "../models/news.model"
);

exports.createNews =
  async (payload) => {
    return await News.create(
      payload
    );
  };

exports.getNews =
  async (keyword) => {
    const filter = keyword
      ? {
          $or: [
            {
              headline: {
                $regex: keyword,
                $options: "i",
              },
            },
            {
              content: {
                $regex: keyword,
                $options: "i",
              },
            },
          ],
        }
      : {};

    return await News.find(
      filter
    ).sort({
      createdAt: -1,
    });
  };