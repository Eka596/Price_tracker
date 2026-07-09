const axios = require('axios');
const cheerio = require('cheerio');

(async () => {
    const url = 'https://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html';
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);
    const priceText = $('.price_color').text();
    const price = parseFloat(priceText.replace('£', ''));
    console.log('Цена:', price);
})();