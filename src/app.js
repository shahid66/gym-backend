
require("dotenv").config();
const express =
  require("express");
const cors =
  require("cors");
const cookieParser =
  require("cookie-parser");

const routes =
  require("./app/routes");
  const webhookRoutes =
  require(
    "./app/modules/booking/webhook.route"
  );

const app = express();

app.use(
  cors({
    origin:
      process.env.BETTER_AUTH_URL,
    credentials: true,
  })
);
app.use(
  "/api/webhooks",
  webhookRoutes
);

app.use(express.json());

app.use(cookieParser());

app.use("/api", routes);

app.get("/", (req, res) => {
  res.send(
    "FitNova API Running"
  );
});

module.exports = app;