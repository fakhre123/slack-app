import { handledMessages } from "../handledMessages/handledMessges.js";


export function helpQuestions(app){
  app.message(/^(help|how its work|use)/i, async ({ message, say }) => {
      handledMessages.add(message.ts);
      const userInput = message.text.trim().toLowerCase();
      const greetingWord = userInput.split(" ")[0];
      let greeting = "Hello";
      if (greetingWord === "help") greeting = "How can I assist you?";
      else if (greetingWord === "how") greeting = "Let me explain how it works!";
      else if (greetingWord === "use") greeting = "Here's how you can use me:";
    
      const howToHelp = [
        "1️⃣ How do I use this bot?",
        "2️⃣ What features does this bot have?",
        "3️⃣ How do I integrate this bot with my workflow?",
        "4️⃣ Where can I find documentation?",
        "5️⃣ Who can I contact for support?",
      ];
    
      const helpQuest = `${greeting}, <@${
        message.user
      }>! \n\nHere are some questions I can help with:\n\n${howToHelp.join("\n")}`;
    
      await say(helpQuest);
    });
    return;
}

export function helpAnswers(app){
    
const answers = {
    "how do i use this bot?":
      "🤖 *How to use this bot:* \n" +
      "1️⃣ Greet the bot – Try saying 'hello', 'hi', or 'hey'. \n" +
      "2️⃣ Ask for help – Type 'help' to see available commands. \n" +
      "3️⃣ Use a button – Type 'button' to see interactive features. \n" +
      "4️⃣ Check your birthday – Type 'my birthday' to see stored info. \n" +
      "5️⃣ More features coming soon! 🚀",
  
    "what features does this bot have?":
      "🤖 *Features of this bot:* \n" +
      "✅ Responds to greetings (hello, hi, hey) \n" +
      "✅ Provides interactive buttons \n" +
      "✅ Helps with common queries \n" +
      "✅ Can check your stored birthday 🎂 \n" +
      "✅ More features coming soon! 🚀",
  
    "how do i integrate this bot with my workflow?":
      "🔗 *Integrating this bot with your workflow:* \n" +
      "1️⃣ Add this bot to your Slack workspace. \n" +
      "2️⃣ Use slash commands or message triggers. \n" +
      "3️⃣ Automate tasks by setting up workflows with Slack APIs. \n" +
      "4️⃣ Customize responses to fit your needs.",
  
    "where can i find documentation?":
      "📖 *Documentation:* \n" +
      "You can find detailed documentation at: [Slack API Docs](https://api.slack.com/) \n" +
      "or refer to our internal guide for more information.",
  
    "who can i contact for support?":
      "📞 *Support Contact:* \n" +
      "If you need help, please contact our support team via: \n" +
      "📧 Email: support@yourcompany.com \n" +
      "💬 Slack Channel: #bot-support \n" +
      "📝 FAQ: [Support Page](https://localhost/3000)",
  };
  
  app.message(async ({ message, say }) => {
    if (handledMessages.has(message.ts)) return;
    const userMessage = message.text.toLowerCase().trim();
    if (answers[userMessage]) {
      await say(
        `Dear<@${message.user}>\n\n${answers[userMessage]}\n\nLet me know if you need more improvements. 🚀`
      );
    } else {
      const questionsList = Object.keys(answers)
        .map((q, index) => `${index + 1}️⃣ ${q}`)
        .join("\n");
      const response = `🤖 Dear <@${message.user}>, I didn't understand your message. Here are some questions I can help with:\n\n${questionsList}\n\nLet me know if you need more improvements. 🚀`;
      await say(response);
    }
  });
}


