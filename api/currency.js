export default async function handler(req, res) {
  try {
    const amount = Number(req.query.amount) || 100;
    const rates = { USD: 0.012, EUR: 0.011 };
    const usd = (amount * rates.USD).toFixed(2);
    const eur = (amount * rates.EUR).toFixed(2);
    res.status(200).json({ amount, usd, eur });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Currency conversion failed." });
  }
}
