const puppeteer = require('puppeteer');

(async () => {
  try {
    console.log("Launching browser...");
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    
    // Capture console logs from the browser
    page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
    page.on('pageerror', error => console.error('BROWSER ERROR:', error.message));
    page.on('requestfailed', request => {
      console.error('BROWSER REQUEST FAILED:', request.url(), request.failure().errorText);
    });

    console.log("Navigating to http://localhost:3000 ...");
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    console.log("Page title:", await page.title());
    
    console.log("Navigating to http://localhost:3000/editor ...");
    await page.goto('http://localhost:3000/editor', { waitUntil: 'networkidle0' });
    console.log("Page title:", await page.title());

    await browser.close();
    console.log("Done.");
  } catch (error) {
    console.error("Puppeteer script failed:", error);
  }
})();
