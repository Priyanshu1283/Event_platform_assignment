const Event = require("../../models/Event");
const { scrapeEventbrite } = require("./eventbrite");
const { scrapeWhatsOnSydney } = require("./whatson");
const { hasEventChanged, normalizeDate } = require("./utils");

const scrapeAndSync = async () => {
  // Pipeline: scrape -> store -> detect changes -> mark inactive
  const sources = [
    { name: "Eventbrite", scrape: scrapeEventbrite },
    { name: "Whatson Sydney", scrape: scrapeWhatsOnSydney },
  ];

  const now = new Date();
  const seenBySource = new Map();

  for (const source of sources) {
    try {
      const scrapedEvents = await source.scrape();
      const seenUrls = [];

      for (const eventData of scrapedEvents) {
        if (!eventData.originalUrl) {
          continue;
        }

        seenUrls.push(eventData.originalUrl);

        const existing = await Event.findOne({
          originalUrl: eventData.originalUrl,
        });

        if (!existing) {
          await Event.create({
            ...eventData,
            dateTime: normalizeDate(eventData.dateTime),
            lastScrapedAt: now,
            status: "new",
            isActive: true,
          });
          continue;
        }

        const changed = hasEventChanged(existing, eventData);
        if (changed) {
          existing.title = eventData.title;
          existing.dateTime = normalizeDate(eventData.dateTime);
          existing.venue = eventData.venue;
          existing.description = eventData.description;
          existing.imageUrl = eventData.imageUrl;
          existing.sourceWebsite = eventData.sourceWebsite;
          existing.status = "updated";
        }

        existing.lastScrapedAt = now;
        existing.isActive = true;
        await existing.save();
      }

      seenBySource.set(source.name, seenUrls);
    } catch (error) {
      console.error(`Scrape failed for ${source.name}`, error);
    }
  }

  // Mark events not seen in latest scrape as inactive
  for (const [sourceName, seenUrls] of seenBySource.entries()) {
    if (!seenUrls.length) {
      continue;
    }

    await Event.updateMany(
      {
        sourceWebsite: sourceName,
        originalUrl: { $nin: seenUrls },
        status: { $ne: "imported" },
      },
      { $set: { status: "inactive", isActive: false, lastScrapedAt: now } }
    );
  }
};

module.exports = { scrapeAndSync };
