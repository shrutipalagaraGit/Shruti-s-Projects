const mongoose = require("mongoose");

let connectedToMongoDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://shrutipalagara_db_user:mern2510@shruticluster.cvhpu6h.mongodb.net/?appName=shruticluster",
    );
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.log("unable to connect MongoDB:", error);
  }
};
connectedToMongoDB();
