require("dotenv").config({ path: "./.env" })
const app = require("./src/app")
const connectToDB = require("./src/config/database")


connectToDB()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})  