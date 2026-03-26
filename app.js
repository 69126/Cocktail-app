const express = require("express");
const axios = require("axios");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

const PORT = 3000;

// Home - Random Cocktail
app.get("/", async (req, res) => {
    try {
        const response = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/random.php");
        const drink = response.data.drinks[0];

        let ingredients = [];
        for (let i = 1; i <= 15; i++) {
            if (drink[`strIngredient${i}`]) {
                ingredients.push(drink[`strIngredient${i}`]);
            }
        }

        res.render("index", { drink, ingredients });

    } catch (error) {
        res.send("Error fetching data");
    }
});

// Search Cocktail
app.get("/search", async (req, res) => {
    const query = req.query.q;

    try {
        const response = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${query}`);
        const drinks = response.data.drinks;

        res.render("search", { drinks });

    } catch (error) {
        res.send("Error fetching search results");
    }
});

// Filter Alcoholic / Non-Alcoholic
app.get("/filter", async (req, res) => {
    const type = req.query.type;

    try {
        const response = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=${type}`);
        const drinks = response.data.drinks;

        res.render("search", { drinks });

    } catch (error) {
        res.send("Error filtering data");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});