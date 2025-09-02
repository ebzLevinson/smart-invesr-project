const YahooFinanceProvider = require('./services/marketData/YahooFinanceProvider');
const provider = new YahooFinanceProvider();

(async () => {
  const history = await provider.getHistory("TSLA", "2024-08-01", new Date(), "1d");
  console.log(history.slice(0,5)); // נראה 5 ימים ראשונים
})();
