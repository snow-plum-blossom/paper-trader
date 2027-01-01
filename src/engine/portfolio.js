export function createPortfolio(startingCash =100000) {
	return{
		cash:startingCash,
		holdings:{},
		trades:[],
	};
}

export function buy(portfolio, symbol, shares, price){
	if (!Number.isFinite(price) || price <= 0) {
		throw new Error("Price must be greater than 0");
	}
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

export function sell(portfolio, symbol, shares, price){
	if (!Number.isFinite(price) || price <= 0) {
		throw new Error("Price must be greater than 0");
	}
	if(shares <=0){
		throw new Error	("Shares must be greater than 0");

	}
	const existing= portfolio.holdings[symbol];
	if (!existing || existing.shares < shares){
		throw new Error("Not enough shares to sell");
	}
	const proceeds = shares*price;
	const realizedPnl = (price- existing.avgPrice)* shares;
	const remaining = existing.shares - shares;

	const newHoldings = {...portfolio.holdings};
	if(remaining === 0){
		delete newHoldings[symbol];
		} else{
			newHoldings[symbol]={shares:remaining, avgPrice:existing.avgPrice};
		}
	return{
		...portfolio,
		cash:portfolio.cash+proceeds,
		holdings:newHoldings,
		trades:[
			...portfolio.trades,
			{type:"SELL", symbol, shares, price, realizedPnl, time:Date.now()},
		],
	};
		
}	

export function getSummary(portfolio, prices) {
	let holdingsValue = 0;
	let unrealizedPnl = 0;

	for (const [symbol, { shares, avgPrice }] of Object.entries(portfolio.holdings)) {
		const price = prices[symbol];
		if (price === undefined) {
			throw new Error(`No price for ${symbol}`);
		}
		holdingsValue += shares * price;
		unrealizedPnl += shares * (price - avgPrice);
	}

	return {
		cash: portfolio.cash,
		holdingsValue,
		totalValue: portfolio.cash + holdingsValue,
		unrealizedPnl,
	};
}