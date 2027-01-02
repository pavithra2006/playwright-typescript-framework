import {test,expect} from "@playwright/test";
import {DataProvider} from "../../utils/DataProvider";

const loginData = DataProvider.readCsv("./testdata/loginData.csv");

console.log("Directory path" + process.cwd());

for(const data of loginData){
 console.log(`${data.username}`);
 test(`Success login ${data.username}`, async({page}) => {
  await page.goto("https://opensource-demo.orangehrmlive.com/");
 });

}

