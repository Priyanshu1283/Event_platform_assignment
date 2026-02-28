const axios = require("axios");
const cheerio = require("cheerio");
const { delay, normalizeText, normalizeDate } = require("./utils");

const WHATSON_URL = "https://whatson.cityofsydney.nsw.gov.au/";

const scrapeWhatsOnSydney = async () => {
  const response = await axios.get(WHATSON_URL, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    },
  });

  const $ = cheerio.load(response.data);
  const events = [];

  $(".card, .event-card, [data-testid='event-card']").each((_, element) => {
    const title =
      normalizeText($(element).find(".card__title").text()) ||
      normalizeText($(element).find("h3").first().text());

    const dateText =
      normalizeText($(element).find("time").first().text()) ||
      normalizeText($(element).find(".card__date").text());

    const venueText =
      normalizeText($(element).find(".card__location").text()) ||
      normalizeText($(element).find(".card__meta").text());

    const url =
      $(element).find("a").first().attr("href") ||
      $(element).closest("a").attr("href");

    const imageUrl =
      $(element).find("img").attr("src") ||
      $(element).find("img").attr("data-src");

    const description = normalizeText($(element).find("p").first().text());

    if (!title || !url) {
      return;
    }

    events.push({
      title,
      dateTime: normalizeDate(dateText),
      venue: { name: venueText, address: "" },
      description,
      imageUrl,
      sourceWebsite: "Whatson Sydney",
      originalUrl: url.startsWith("http") ? url : `${WHATSON_URL}${url.replace(/^\/+/, "")}`,
    });
  });

  await delay(1200);
  return events;
};

module.exports = { scrapeWhatsOnSydney };
