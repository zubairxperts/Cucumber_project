import {BeforeAll,AfterAll,After,Before, Status} from "@cucumber/cucumber"

import {Browser, BrowserContext, chromium, Page} from "@playwright/test"

export let browser:Browser;
export let context:BrowserContext;
export let page:Page;

BeforeAll(async function(){
    browser= await chromium.launch({headless:false,args:['--start-maximized']});
    console.log("Before All");
});

AfterAll(async function(){
          await page.close();
          await context.close();
          await browser.close();
});

Before(async function(){
         context= await browser.newContext({viewport:null});
          page= await context.newPage();
});

After(async function(scenario){
    if(scenario.result?.status==Status.FAILED){
        //await page.screenshot({path:`screenshots/${pickle.name}.png`,type:'png'});}
        const screenshot=await this.page.screenshot({fullpage:true});
        await this.attach(screenshot,"image/png")


}
});

Before(async function(){
         console.log("Before")
});

After(async function(){
    console.log("After")
});



