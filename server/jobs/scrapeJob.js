const cron = require("node-cron");
const { scrapeAndSync } = require("../services/scraper");

const scheduleScrapeJob = () => {
  const cronExpression = process.env.SCRAPE_CRON || "0 */6 * * *";

  cron.schedule(cronExpression, async () => {
    await scrapeAndSync();
  });
};

module.exports = scheduleScrapeJob;
