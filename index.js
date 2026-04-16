const express = require("express");
const app = express();

app.use(express.json());

app.post("/api/pricing/calculate", (req, res) => {
  const { weightKg, cremationType, ashesReturn } = req.body;

  let base = cremationType === "standard" ? 1500 : 800;

  let weightCharge = weightKg > 50 ? (weightKg - 50) * 10 : 0;

  let ashesCharge = ashesReturn === "courier" ? 200 : 0;

  let total = base + weightCharge + ashesCharge;

  res.json({
    total,
    breakdown: [
      { label: "Base", amount: base },
      { label: "Weight", amount: weightCharge },
      { label: "Ashes", amount: ashesCharge }
    ]
  });
});

app.get("/api/healthz", (req, res) => {
  res.send("OK");
});

app.listen(3000, () => console.log("Server running"));
