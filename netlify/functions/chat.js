const fetch = require("node-fetch");

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");

    const message = body.message || "";
    const lang = body.lang || "en";
    const emotion = body.emotion || "normal";

    if (!message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ reply: "No message provided" }),
      };
    }

    const text = message.toLowerCase();

    // 💙 SAFETY
    if (
      text.includes("suicide") ||
      text.includes("kill myself") ||
      text.includes("i want to die") ||
      text.includes("hurt myself")
    ) {
      return {
        statusCode: 200,
        body: JSON.stringify({
          reply:
            "I'm really sorry you're feeling this way 💙 Please talk to someone you trust.",
        }),
      };
    }

    // 🔑 CHECK API KEY
    if (!process.env.GROQ_API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          reply: "⚠️ Missing API key",
        }),
      };
    }

    // 🤖 GROQ CALL
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  model: "llama-3.1-8b-instant",
  messages: [
    {
      role: "system",
      content: `You are a kind emotional support AI. Reply in ${lang}. Keep answers short.`,
    },
    {
      role: "user",
      content: message,
    },
  ],
}),
    });

    const data = await response.json();

    console.log("GROQ RESPONSE:", JSON.stringify(data));

    if (!data || !data.choices || !data.choices[0]) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          reply: "⚠️ AI not responding properly",
        }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        reply: data.choices[0].message.content,
      }),
    };

  } catch (err) {
    console.error("ERROR:", err);

    return {
      statusCode: 500,
      body: JSON.stringify({
        reply: "⚠️ Server crashed",
      }),
    };
  }
};