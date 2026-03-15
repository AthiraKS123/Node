// const express = require("express");
// const app = express();

// app.use(express.json());


// // Fake database
// let drivers = [
//   { id: 1, name: "Rahul", city: "Kochi" },
//   { id: 2, name: "Arjun", city: "Palakkad" }
// ];

// let users = [
//   { id: 1, name: "Athira" },
//   { id: 2, name: "Meera" }
// ];

// let bookings = [];


// // API routes
// app.get("/", (req, res) => {
//   res.send("API is working!");
// });

// app.get("/drivers", (req, res) => {
//   res.json(drivers);
// });

// app.post("/drivers", (req, res) => {

//   const newDriver = req.body;

//   drivers.push(newDriver);

//   res.json({
//     message: "Driver added successfully",
//     driver: newDriver
//   });

// });


// app.put("/drivers/:id", (req, res) => {

//   const id = parseInt(req.params.id);

//   const driver = drivers.find(d => d.id === id);

//   if (driver) {
//     driver.name = req.body.name;
//     driver.city = req.body.city;

//     res.json({
//       message: "Driver updated successfully",
//       driver
//     });

//   } else {
//     res.status(404).json({
//       message: "Driver not found"
//     });
//   }

// });


// app.delete("/drivers/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   // Find index of driver to delete
//   const index = drivers.findIndex(d => d.id === id);

//   if (index !== -1) {
//     // Remove driver from array
//     const deletedDriver = drivers.splice(index, 1);

//     res.json({
//       message: "Driver deleted successfully",
//       deletedDriver
//     });
//   } else {
//     res.status(404).json({
//       message: "Driver not found"
//     });
//   }
// });



// // start server
// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });







// const express = require("express");
// const app = express();

// app.use(express.json());

// const driverRoutes = require("./routes/drivers.js");

// app.use("/drivers", driverRoutes);

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });





// after db setup


require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());

connectDB();

const driverRoutes = require("./routes/drivers");
app.use("/api/drivers", driverRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});