const express = require("express");
const app = express();

app.use(express.json());

const crystalMap = {
  Love: ["Rose Quartz"],
  Money: ["Citrine"],
  Protection: ["Black Tourmaline"]
};

function getCrystalRecommendation(answers) {
  let result = [];

  answers.forEach(a => {
    if (crystalMap[a]) {
      result.push(...crystalMap[a]);
    }
  });

  return [...new Set(result)];
}

app.post("/quiz", (req, res) => {
  const answers = req.body.answers;
  const recommended = getCrystalRecommendation(answers);

  res.json({ recommended });
});

app.get("/", (req, res) => {
  res.send("Crystal Quiz API Running 🚀");
});

app.listen(3000, () => console.log("Server started"));