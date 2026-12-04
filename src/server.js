const express = require("express");
const cors = require("cors");
const healthRoutes = require("./routes/health");
const companyRoutes = require("./routes/companies");
const newsRoutes = require("./routes/news");
const opportunityRoutes = require("./routes/opportunities");
const risksRouter = require("./routes/risks");
const dashboardRouter = require("./routes/dashboard");
const signalsRouter = require("./routes/signals");
const portfolioRouter = require("./routes/portfolio");

const app = express();
const PORT = 3000;

app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/companies", companyRoutes);
app.use("/news", newsRoutes);
app.use("/opportunities", opportunityRoutes);
app.use("/risks", risksRouter);
app.use("/dashboard", dashboardRouter);
app.use("/signals", signalsRouter);
app.use("/portfolio", portfolioRouter);

app.listen(PORT, () => {
  console.log(`ANKORI backend running on http://localhost:${PORT}`);
});
