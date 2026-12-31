import{Given,When,Then} from "@cucumber/cucumber";
import {Browser, BrowserContext, chromium, Page} from "@playwright/test"
import{page,context,browser} from "./hooks";



When('To use click cart button',async function () {
        await page.getByPlaceholder("Username").fill("standard_user");
        await page.getByPlaceholder("Password").fill("secret_sauce");
          await page.locator('[type="submit"]').click();
        await page.locator(".shopping_cart_link").click();
        await page.pause();     
    
});