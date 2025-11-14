import { handledMessages } from "../handledMessages/handledMessges.js";

export function logInButton(app) {
  app.message("login", async ({ message, say }) => {
    handledMessages.add(message.ts);
    await say({
      blocks: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `Hey there <@${message.user}>! Click the button to log in.`,
          },
          accessory: {
            type: "button",
            text: { type: "plain_text", text: "Log In" },
            action_id: "button_click",
          },
        },
      ],
      text: `Hey there <@${message.user}>!`,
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
            text: "User Login",
          },
          blocks: [
            {
              type: "input",
              block_id: "email_block",
              element: {
                type: "plain_text_input",
                action_id: "email_input",
                placeholder: {
                  type: "plain_text",
                  text: "Enter your email",
                },
              },
              label: {
                type: "plain_text",
                text: "Email",
              },
            },
            {
              type: "input",
              block_id: "password_block",
              element: {
                type: "plain_text_input",
                action_id: "password_input",
                placeholder: {
                  type: "plain_text",
                  text: "Enter your password",
                },
              },
              label: {
                type: "plain_text",
                text: "Password",
              },
            },
          ],
          submit: {
            type: "plain_text",
            text: "Submit",
          },
        },
      });
    } catch (error) {
      console.error("Error opening modal:", error);
    }
  });
}
