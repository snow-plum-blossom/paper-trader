import {createPortfolio, buy, sell} from "./portfolio.js";

let p = createPortfolio();
p = buy(p, "RELIANCE", 10, 2500);
p = buy(p,"RELIANCE",10, 2700);
p = sell(p,"RELIANCE",5,2800);
console.log(JSON.stringify(p, null,2));
