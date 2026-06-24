const mongoose = require(
  "mongoose"
);

const newsSchema =
  new mongoose.Schema(
    {
      headline: {
        type: String,
        required: true,
        trim: true,
      },

      content: {
        type: String,
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

newsSchema.index({
  headline: "text",
  content: "text",
});

module.exports =
  mongoose.model(
    "News",
    newsSchema
  );