export function createPortfolio(startingCash =100000) {
	return{
		cash:startingCash,
		holdings:{},
		trades:[],
	};
}

export function buy(portfolio, symbol, shares, price){
	if (shares <= 0 ) {
		throw new Error("Share value must be greater than 0");
	}


const cost = shares*price;
	if (cost > portfolio.cash) {
		throw new Error ("Not enough cash to buy");
	}

const existing= portfolio.holdings[symbol]
let newShares;
let newAvgPrice;

if (existing) {
	newShares = existing.shares+ shares;

	newAvgPrice= (existing.shares * existing.avgPrice +cost)/ newShares;

}else{
	newShares= shares;
	newAvgPrice=price;
}
return{
	...portfolio,
	cash:portfolio.cash - cost,
	holdings:{
		...portfolio.holdings,
		[symbol]:{shares:newShares, avgPrice: newAvgPrice },
	},
	trades:[
		...portfolio.trades,
		{type:"BUY", symbol, shares, price, time:Date.now()},
		],
	};
	

}

