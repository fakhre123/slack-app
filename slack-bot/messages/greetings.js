import { handledMessages } from "../handledMessages/handledMessges.js";



export  function helloGreetings(app) {
  app.message(/^(hi|hello|hey)/i, async ({ message, say }) => {
    handledMessages.add(message.ts);
    const greeting = message.text;
    await say(`${greeting}, <@${message.user}> how are you?`);
  });
  return;
}
