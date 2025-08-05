const { error } = require("console");
const { promises } = require("dns");
const https = require("https");

const makePokeUrl = (pokemon) =>
  `https://pokeapi.co/api/v2/pokemon/${pokemon}/`;
const pikaUrl = makePokeUrl("pikachu");
const myPromiseApi = (url) => {
  return new Promise((resolve, reject) => {
    https
      .get(url, (resp) => {
        let data = "";
        resp.on("data", (chunk) => {
          data += chunk;
        });
        resp.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject("Oops, this isn't JSON");
          }
        });
      })
      .on("error", (err) => {
        reject(err.message);
      });
  });
};

const starters = ["bulbasaur", "charmander", "squirtle"];
const promieses = starters.map((pokemon) => myPromiseApi(makePokeUrl(pokemon)));
Promise.all(promieses)
  .then((values) => {
    values.forEach((pokeData, index) => {
      console.log(`Pokemon ${index}: ${pokeData.name}`);
    });
  })
  .catch((err) => {
    console.log("error:", err);
  });

myPromiseApi(pikaUrl)
  .then((data) => {
    if (data.held_items && data.held_items.length > 0) {
      const firstItemurl = data.held_items[0].item.url;
      return myPromiseApi(firstItemurl);
    } else {
      throw new Error("not found");
    }
  })
  .then((itemData) => {
    console.log("held item:", itemData);
  })
  .catch((err) => {
    console.log("error", err);
  });
