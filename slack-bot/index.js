import pkg from "@slack/bolt";  
import dotenv from "dotenv";
import {helloGreetings} from "./messages/greetings.js";
import{  logInButton} from "./messages/button.js"; 
import { helpAnswers, helpQuestions } from "./messages/help.js"; 
import {LoginModal,  submitMessageModal} from "./commands/modal.js";
import { QutesByNumber, randomQuoteCommand } from "./commands/randomQuotes.js";

dotenv.config();

const { App } = pkg; 


const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
    socketMode: true,
    appToken: process.env.SLACK_APP_TOKEN,  
    port: process.env.PORT,
});

console.log("⚡ Slack bot is running!");

// ✅ Predefined message handlers

helloGreetings(app);
logInButton(app);
submitMessageModal(app);
LoginModal(app);
randomQuoteCommand(app);
QutesByNumber(app);
helpQuestions(app);
helpAnswers(app);

// ✅ Start Slack App
import { WebClient } from "@slack/web-api";

const token = process.env.SLACK_BOT_TOKEN;
const client = new WebClient(token);

async function getChannelList() {
  try {
    const result = await client.conversations.list();
    console.log(result.channels.map(channel => ({
      name: channel.name,
      id: channel.id
    })));
  } catch (error) {
    console.error("Error fetching channels:", error);
  }
}
getChannelList();



(async () => {
    await app.start();
    console.log("⚡️ Bolt app is running!");
})();
