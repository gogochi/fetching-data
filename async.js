const puppeteer = require('puppeteer');

async function click() {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();
    await page.goto('https://popcat.click/');
    await page.click('div.cat-img');
}

click();