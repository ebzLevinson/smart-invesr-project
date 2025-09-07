const MarketDataService = require("./MarketDataService");
const YahooFinanceProvider = require("./YahooFinanceProvider");

function createMarketDataService() {
  const provider = new YahooFinanceProvider();
  return new MarketDataService(provider);
}

module.exports = createMarketDataService;