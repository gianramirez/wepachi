// This lives on your server, NOT in the browser
export default async function handler(req, res) {
    const { messages, stats } = req.body;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.ANTHROPIC_API_KEY, // Hidden Key
            "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
            model: "claude-3-haiku-20240307", // Haiku is cheaper and faster for a pet
            max_tokens: 150,
            system: `You are Wepachi, a virtual coquí pet. Hunger: ${stats.hunger}%, Energy: ${stats.energy}%. 
               Speak in heavy PR Spanglish. Short, funny responses. Never break character.`,
            messages: messages
        })
    });

    const data = await response.json();
    res.status(200).json(data);
}