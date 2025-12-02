const express = require("express");
const app = express();


// 1. Greetings Route

app.get("/greetings/:username", (req, res) => {
  const username = req.params.username;
  res.send(`Hello there, ${username}!`);
});


// 2. Roll the Dice Route

app.get("/roll/:number", (req, res) => {
  const num = Number(req.params.number);

  if (isNaN(num)) {
    return res.send("You must specify a number.");
  }

  const result = Math.floor(Math.random() * (num + 1));
  res.send(`You rolled a ${result}.`);
});


// 3. Collectibles Route

const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 }
];

app.get("/collectibles/:index", (req, res) => {
  const index = Number(req.params.index);
  const item = collectibles[index];

  if (!item) {
    return res.send("This item is not yet in stock. Check back soon!");
  }

  res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`);
});


// 4. Shoes Filtering Using Query Parameters

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];

app.get("/shoes", (req, res) => {
  let results = shoes;

  const min = Number(req.query["min-price"]);
  const max = Number(req.query["max-price"]);
  const type = req.query.type;

  if (!isNaN(min)) {
    results = results.filter((shoe) => shoe.price >= min);
  }
  if (!isNaN(max)) {
    results = results.filter((shoe) => shoe.price <= max);
  }
  if (type) {
    results = results.filter((shoe) => shoe.type === type);
  }

  res.send(results);
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000 ");
});
