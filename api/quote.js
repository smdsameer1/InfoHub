export default async function handler(req, res) {
  try {
    const quote = {
      quote: "The only limit to our realization of tomorrow is our doubts of today.",
      author: "Franklin D. Roosevelt"
    };
    res.status(200).json(quote);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch quote." });
  }
}
