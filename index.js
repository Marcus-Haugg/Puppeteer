const puppeteer = require("puppeteer");

async function scrap() {
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    await page.goto("https://books.toscrape.com/");
    await page.waitForNetworkIdle();

    const result = await page.evaluate(() => {
        const books = [];
        document.querySelectorAll("h3 > a").forEach(book => books.push(book.title));
        return books;
    });

    console.log(result);

const result2 = await page.evaluate(() => {
        const books = [];
        document.querySelectorAll(".price_color").forEach(book => books.push(book.innerText));
        return books;
    });

    console.log(result2);    

    browser.close();

}

scrap();