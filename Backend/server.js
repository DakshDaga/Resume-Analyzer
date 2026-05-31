require("dotenv").config({ path: "./.env" })
const app = require("./src/app")
const connectToDB = require("./src/config/database")


connectToDB()

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});