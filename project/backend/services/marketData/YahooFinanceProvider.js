const yahooFinance = require("yahoo-finance2").default;
class YahooFinanceProvider {
  async search(query) {
    const result = await yahooFinance.search(query);
    return result.quotes.map((q) => ({
      symbol: q.symbol,
      name: q.shortname || q.longname,
    }));
  }
  async getPrice(symbol) {
    const quote = await yahooFinance.quote(symbol);
    return {
      symbol: quote.symbol,
      price: quote.regularMarketPrice,
      currency: quote.currency,
      time: quote.regularMarketTime,
    };
  }
  async getHistory(symbol,period1 = "2024-01-01", period2 = new Date(),interval = "1d") {
    const history = await yahooFinance.chart(symbol, { period1,period2,interval,});

    return history.quotes.map((h) => ({
      date: h.date,
      open: h.open,
      close: h.close,
      high: h.high,
      low: h.low,
      volume: h.volume,
    }));
  }
}

module.exports = YahooFinanceProvider;
