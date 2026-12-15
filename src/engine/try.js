import {createPortfolio, buy} from "./portfolio.js";

let p = createPortfolio();
p = buy(p, "RELIANCE", 10, 2500);
p = buy(p,"RELIANCE",10, 2700);
console.log(JSON.stringify(p, null,2));
