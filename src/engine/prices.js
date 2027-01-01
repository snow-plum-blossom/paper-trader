import YahooFinance from "yahoo-finance2";
const yahoo = new YahooFinance();
export async function getLivePrice(symbol){
	const quote = await yahoo.quote(`${symbol}.NS`);
	return{
	 price : quote.regularMarketPrice,
	 changePercent: quote.regularMarketChangePercent,
	};
}