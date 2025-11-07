export default function handler(req, res) {
  res.status(200).json({
    message: "Vercel backend is alive and slaying ✨",
    method: req.method,
    timestamp: new Date().toISOString()
  });
}
