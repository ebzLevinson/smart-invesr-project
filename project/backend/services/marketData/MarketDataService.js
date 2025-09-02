class MarketDataService {
    constructor(provider) {
      this.provider = provider;
    }
  
    async search(query) {
      return this.provider.search(query);
    }
  
    async getPrice(symbol) {
      return this.provider.getPrice(symbol);
    }
  
    async getHistory(symbol, range) {
      return this.provider.getHistory(symbol, range);
    }
  }
  
  module.exports = MarketDataService;