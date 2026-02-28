const axios = require("axios");
const cheerio = require("cheerio");
const { delay, normalizeText, normalizeDate } = require("./utils");

const EVENTBRITE_URL =
  "https://www.eventbrite.com.au/d/australia--sydney/events/";

const scrapeEventbrite = async () => {
  const response = await axios.get(EVENTBRITE_URL, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    },
  });

  const $ = cheerio.load(response.data);
  const events = [];

  $(
    "[data-testid='event-card'], .search-event-card-wrapper, .eds-event-card-content__content"
  ).each((_, element) => {
    const title =
      normalizeText(
        $(element).find("[data-testid='event-card-title']").text()
      ) ||
      normalizeText($(element).find(".eds-event-card__formatted-name--is-clamped").text()) ||
      normalizeText($(element).find("h3").first().text());

    const dateText =
      normalizeText(
        $(element).find("[data-testid='event-card-date']").text()
      ) || normalizeText($(element).find("time").first().text());

    const venueText =
      normalizeText(
        $(element).find("[data-testid='event-card-venue']").text()
      ) || normalizeText($(element).find(".card-text--truncated__three").text());

    const url =
      $(element).find("a").first().attr("href") ||
      $(element).closest("a").attr("href");

    const imageUrl =
      $(element).find("img").attr("src") ||
      $(element).find("img").attr("data-src");

    const description = normalizeText(
      $(element).find(".eds-text-color--grey-600").text()
    );

    if (!title || !url) {
      return;
    }

    events.push({
      title,
      dateTime: normalizeDate(dateText),
      venue: { name: venueText, address: "" },
      description,
      imageUrl,
      sourceWebsite: "Eventbrite",
      originalUrl: url.startsWith("http") ? url : `https://www.eventbrite.com.au${url}`,
    });
  });

  await delay(1200);
  return events;
};

module.exports = { scrapeEventbrite };
