app.message(async ({ message, say }) => {
    if (handledMessages.has(message.ts)) return;
  
    const questions = [
      "1️⃣ How do I use this bot?",
      "2️⃣ What features does this bot have?",
      "3️⃣ How do I integrate this bot with my workflow?",
      "4️⃣ Where can I find documentation?",
      "5️⃣ Who can I contact for support?",
    ];
  
    const response = `🤖 I didn't understand your message, <@${
      message.user
    }>. Here are some questions I can help with:\n\n${questions.join("\n")}`;
  
    await say(response);
  });
  app.message("help", async ({ message, say }) => {
    handledMessages.add(message.ts);
    const questions = [
      "1️⃣ How do I use this bot?",
      "2️⃣ What features does this bot have?",
      "3️⃣ How do I integrate this bot with my workflow?",
      "4️⃣ Where can I find documentation?",
      "5️⃣ Who can I contact for support?",
    ];
    const response = `Hey there how i can help you, <@${
      message.user
    }>. Here are some questions I can help with:\n\n${questions.join("\n")}`;
    await say(response);
  });
  app.command("/add_num",async ({command, ack , say})=>{
    handledMessages.add(message.ts);
    await ack();
    const number = command.text.split(' ');
    const sum = number.reduce((a ,b)=> parseInt(a) + parseInt(b),0);
    await say(`sum is ${sum}`)
  
  })

  (async () => {
    try {
      const result = await app.client.conversations.list({
        token: process.env.SLACK_BOT_TOKEN,
      });
  
      console.log("Channels:", result.channels);
    } catch (error) {
      console.error("Error fetching channels:", error);
    }
  })();
  console.log("SLACK_BOT_TOKEN:", process.env.SLACK_BOT_TOKEN);


  export default function Button(app){
    app.message("button", async ({ message, say }) => {
        handledMessages.add(message.ts);
        await say({
          blocks: [
            {
              type: "section",
              text: { type: "mrkdwn", text: `Hey there <@${message.user}>!` },
              accessory: {
                type: "button",
                text: { type: "plain_text", text: "Click Me" },
                action_id: "button_click",
              },
            },
          ],
          text: `Hey there <@${message.user}>!`,
        });
        return;
      });
}
const handledMessages = new Set(); 

export default function Button(app) {
  app.command("/login", async ({ command, say }) => {
      await say({
          blocks: [
              {
                  type: "section",
                  text: { type: "mrkdwn", text: `Hey there <@${command.user}>! Click the button to log in.` },
                  accessory: {
                      type: "button",
                      text: { type: "plain_text", text: "Log In" },
                      action_id: "button_click"
                  }
              }
          ],
          text: `Hey there <@${message.user}>!`
      });
  });

  app.action("button_click", async ({ body, ack, client }) => {
      await ack();

      try {
          await client.views.open({
              trigger_id: body.trigger_id,
              view: {
                  type: "modal",
                  callback_id: "login_modal",
                  title: {
                      type: "plain_text",
                      text: "User Login"
                  },
                  blocks: [
                      {
                          type: "input",
                          block_id: "email_block",
                          element: {
                              type: "plain_text_input",
                              action_id: "email_input"
                          },
                          label: {
                              type: "plain_text",
                              text: "Email"
                          }
                      },
                      {
                          type: "input",
                          block_id: "password_block",
                          element: {
                              type: "plain_text_input",
                              action_id: "password_input",
                              type: "plain_text_input",
                              placeholder: {
                                  type: "plain_text",
                                  text: "Enter your password"
                              }
                          },
                          label: {
                              type: "plain_text",
                              text: "Password"
                          }
                      }
                  ],
                  submit: {
                      type: "plain_text",
                      text: "Submit"
                  }
              }
          });
      } catch (error) {
          console.error("Error opening modal:", error);
      }
  });


  app.view("login_modal", async ({ ack, body, view, client }) => {
      await ack(); 

      const user = body.user.id;
      const email = view.state.values.email_block.email_input.value;
      const password = view.state.values.password_block.password_input.value;

      console.log(`User ${user} logged in with Email: ${email} and Password: ${password}`);

      // You can now validate credentials (send to backend, check DB, etc.)

      // Send a message back to the user
      await client.chat.postMessage({
          channel: user,
          text: `✅ Login successful! Welcome, <@${user}>.`
      });
  });
}
app.event('message', async ({ event, say }) => {
  if (event.channel_type === 'im') {  // Handle only direct messages (DMs)
      const userMessage = event.text.toLowerCase();

      if (userMessage.includes("login")) {
          await say("Please enter your credentials to log in.");
      } else if (userMessage.includes("quote")) {
          await say("Fetching a random quote for you...");
      } else {
          await say("I didn't understand that. Try 'login' or 'quote'.");
      }
  }
});
  


app.event('message', async ({ event, say }) => {
  if (event.channel_type === 'im') {  // Handle only direct messages (DMs)
      const userMessage = event.text.toLowerCase();

      if (userMessage.includes("login")) {
          await say("Please enter your credentials to log in.");
      } else if (userMessage.includes("quote")) {
          await say("Fetching a random quote for you...");
      } else {
          await say("I didn't understand that. Try 'login' or 'quote'.");
      }
  }
});