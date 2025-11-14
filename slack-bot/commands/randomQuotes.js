import fs from "fs/promises";
import path from "path";

export function randomQuoteCommand(app) {
  app.command("/random_quote", async ({ command, ack, say }) => {
    await ack();

    try {
      const filePath = path.resolve("utils/data.json");
      const data = await fs.readFile(filePath, "utf-8");
      const jsonData = JSON.parse(data);

      if (!jsonData.quotes || jsonData.quotes.length === 0) {
        throw new Error("No quotes found in JSON file.");
      }

      const randomIndex = Math.floor(Math.random() * jsonData.quotes.length);
      const randomQuote = jsonData.quotes[randomIndex];

      await say(`"${randomQuote.text}" - ${randomQuote.author || "Unknown"}`);
      
    } catch (error) {
      console.error("Failed to fetch quote:", error);
      await say("❌ Sorry, I couldn't fetch a quote right now.");
    }
  });
}

export function QutesByNumber(app) {
  app.command("/quote", async ({ command, ack, say }) => {
    await ack();

    try {
      const filePath = path.resolve("utils/data.json");
      const data = await fs.readFile(filePath, "utf-8");
      const jsonData = JSON.parse(data);

      if (!jsonData.quotes || jsonData.quotes.length === 0) {
        throw new Error("No quotes found in JSON file.");
      }


      let numQuotes = parseInt(command.text.trim()) || 1;
      numQuotes = Math.min(numQuotes, jsonData.quotes.length); 

      const shuffledQuotes = jsonData.quotes.sort(() => 0.5 - Math.random());
      const selectedQuotes = shuffledQuotes.slice(0, numQuotes);


      const response = selectedQuotes
        .map(q => `*"${q.text}"* - ${q.author || "Unknown"}`)
        .join("\n\n");

      await say(response);
    } catch (error) {
      console.error("Failed to fetch quote:", error);
      await say("❌ Sorry, I couldn't fetch a quote right now.");
    }
  });
}
