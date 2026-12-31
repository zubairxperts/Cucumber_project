
import{Given,When,Then, setDefaultTimeout} from "@cucumber/cucumber";
import {Browser, BrowserContext, chromium, Page} from "@playwright/test"
import{page,context,browser} from "./hooks";

setDefaultTimeout:60000

Then('To user click a product', async function () {
       await page.getByText("Sauce Labs Bike Light").click();
      
});

Given('To user launch chrome browser and pass valid url', async function () {   
          await page.goto("https://www.saucedemo.com/");
});

When('To user enter valid username and password',  async function () {
        await page.getByPlaceholder("Username").fill("standard_user");
        await page.getByPlaceholder("Password").fill("secret_sace");
});

When('To use enter error username and password',async function () {
       await page.getByPlaceholder("Username").fill("standard_user");
        await page.getByPlaceholder("Password").fill("secret_sauce");
});

Given('To user launch chrome browser', async function () {
          await page.goto("https://www.saucedemo.com/");
});



When('to user enter username {string} and password {string}', async function (user, pass) {
        await page.getByPlaceholder("Username").fill(user);
        await page.getByPlaceholder("Password").fill(pass);
});

Then('To user click login button', async function () {
          await page.locator('[type="submit"]').click();       
});