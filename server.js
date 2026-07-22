const express = require("express");
const { nanoid } = require("nanoid");
const app = express();
const urlDatabase = {};

const PORT = process.env.PORT || 3000;


app.use(express.json());
app.get("/", (req, res) => {
  res.send(`Welcome to URL shortener API `);
});

app.post("/shorten", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      message: "URL is required",
    });
  }

  const shortId = nanoid(6);

  urlDatabase[shortId] = url;

  res.json({
    shortId,
    shortUrl: `http://localhost:3000/${shortId}`,
  });
});

app.get("/:shortId", (req, res) => {
  const { shortId } = req.params;

  const originalUrl = urlDatabase[shortId];

  if (!originalUrl) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(originalUrl);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});