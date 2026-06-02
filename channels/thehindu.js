import { load } from "cheerio";
import Parser from "rss-parser";

// const Parser = require("rss-parser");
// const cheerio = require("cheerio");
const parser = new Parser();

export default async function getNewsTHEHINDU() {

    const feed = await parser.parseURL(
        // "https://feeds.feedburner.com/ndtvnews-top-stories"
        "https://www.thehindu.com/news/feeder/default.rss"
        // "https://feeds.bbci.co.uk/news/rss.xml"
    );

    let news = [];

    console.log("hindu feed");
    console.dir(feed.items[0], {
        depth: null
    });

    for (const item of feed.items.slice(0, 5)) {

        try {

            const response = await fetch(item.link);

            const html = await response.text();

            const $ = load(html);

            const image = $('meta[property="og:image"]').attr("content");


            news.push({
                title: item.title,
                body: item.content,
                image
            });

        } catch (err) {

            console.log(err);

        }

    }

    return news;

}

