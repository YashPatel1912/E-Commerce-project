require("dotenv").config();
const express = require("express");
const App = express();
const authRouter = require("./router/auth-router");
const contactRoute = require("./router/contact-router");
const serviceRoute = require("./router/service-router");
const adminRoute = require("./router/admin-route");
const connectDb = require("./utils/db");
const errorMiddleware = require("./middleware/error_middleware");
const cors = require("cors");

// handling cors policy
const corsOption = {
  origin: "http://localhost:5173",
  methods: "PUT, GET, POST, PATCH, HEAD, DELETE ",
  credential: true,
};
App.use(cors(corsOption));

App.use(express.json());

App.use("/auth/", authRouter);
App.use("/contact", contactRoute);
App.use("/service", serviceRoute);

//lets find admin route
App.use("/admin", adminRoute);

App.use(errorMiddleware);

const PORT = 5000;
connectDb().then(() => {
  App.listen(PORT, () => console.log(`server is running at port : ${PORT}`));
});
