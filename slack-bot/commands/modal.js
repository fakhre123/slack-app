export function submitMessageModal(app) {
  app.command("/message", async ({ ack, body, client, logger }) => {
    await ack();
    try {
      const result = await client.views.open({
        trigger_id: body.trigger_id,
        view: {
          type: "modal",
          callback_id: "modal_submission",
          title: {
            type: "plain_text",
            text: "Submit a Message",
          },
          blocks: [
            {
              type: "section",
              text: {
                type: "mrkdwn",
                text: "✉️ *Submit your message to the sponsor.*\n\nPlease enter your message below:",
              },
            },
            {
              type: "input",
              block_id: "message_input",
              label: {
                type: "plain_text",
                text: "Your Message",
              },
              element: {
                type: "plain_text_input",
                action_id: "user_message",
                multiline: true,
                placeholder: {
                  type: "plain_text",
                  text: "Type your message here...",
                },
              },
            },
          ],
          submit: {
            type: "plain_text",
            text: "Send",
          },
        },
      });
      logger.info(result);
    } catch (error) {
      logger.error(error);
    }
  });
  app.view("modal_submission", async ({ ack, body, view, client, logger }) => {
    await ack();
    const user = body.user.id;
    const userMessage = view.state.values.message_input.user_message.value;

    try {
      const sponsorChannel = "C08JHLXBG4S";
      await client.chat.postMessage({
        channel: sponsorChannel,
        text: `📢 *New Submission from <@${user}>:*\n\n${userMessage}`,
      });

      await client.chat.postMessage({
        channel: user,
        text: "✅ Your message has been sent successfully to the sponsor!",
      });
    } catch (error) {
      logger.error(error);
    }
  });
}

export function LoginModal(app) {
  app.command("/login", async ({ command, ack, client }) => {
    await ack();

    try {
      await client.views.open({
        trigger_id: command.trigger_id,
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

  app.view("login_modal", async ({ ack, body, view, client }) => {
    await ack();

    const user = body.user.id;
    const email = view.state.values.email_block.email_input.value;
    const password = view.state.values.password_block.password_input.value;
    try {
      await client.chat.postMessage({
        channel: user,
        text: `✅ Login successful! Welcome, <@${user}>. `,
      });

      console.log(
        `User ${user} logged in with Email: ${email} and Password: ${password}`
      );
    } catch (error) {
      logger.error(error);
    }
  });
}
