import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/config.db.js";
import createUserRoutes from "./routes/createUserRoute.js";
import changeStatusRoutes from "./routes/changeStatusRoutes.js";
import getDistanceRoutes from "./routes/getDistanceRoute.js";
import getUserListing from "./routes/getUserListingRoutes.js";



dotenv.config();
const allowed = [process.env.FRONTEND_URL1, process.env.FRONTEND_URL2];

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like Postman or server-to-server)

      if (!origin) return callback(null, true);

      if (allowed.indexOf(origin) !== -1) {
        //  Origin is allowed
        return callback(null, true);
      } else {
        //  Origin not allowed
        return callback(null, false);
      }
    },
    methods: ["GET", "POST", "DELETE"],
    credentials: true,
  })
);

app.use("/create-user", createUserRoutes);
app.use("/change-status", changeStatusRoutes);
app.use("/get-distance", getDistanceRoutes);
app.use("/user-listing", getUserListing);

connectDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to the database:", error);
  });
