const mongoose = require("mongoose");

let studentSchema = mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  password: String,
  mobile: Number,
  batchID: String,
});

let studentModel = mongoose.model(
  "mern2510",
  studentSchema,
  "mern2510students",
);

let insertStudentData = async () => {
  try {
    let shrutiData = new studentModel({
      firstName: "Shruti",
      lastName: "Palagara",
      email: "shrutipalagara@gmail.com",
      password: "12345",
      mobile: 9392219136,
      batchID: "MERN2510",
    });

    let lahariData = new studentModel({
      firstName: "Lahari Priya",
      lastName: "Gollapali",
      email: "lahari@gmail.com",
      password: "12345",
      mobile: 9392219136,
      batchID: "MERN2510",
    });
    await studentModel.insertMany([shrutiData, lahariData]);
    console.log({ message: "Student data inserted successfully" });
  } catch (error) {
    console.log("Error inserting student data:", error);
  }
};

let connectedToMongoDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://shrutipalagara_db_user:mern2510@shruticluster.cvhpu6h.mongodb.net/mern2510studentslist?appName=shruticluster",
    );
    console.log("Connected to MongoDB successfully");
    await insertStudentData();
  } catch (error) {
    console.log("unable to connect MongoDB:", error);
  }
};
connectedToMongoDB();
