// let drivers = [
//   { id: 1, name: "Rahul", city: "Kochi" },
//   { id: 2, name: "Arjun", city: "Palakkad" }
// ];

// exports.getDrivers = (req, res) => {
//   res.json(drivers);
// };

// exports.addDriver = (req, res) => {
//   const newDriver = req.body;
//   drivers.push(newDriver);

//   res.json({
//     message: "Driver added",
//     driver: newDriver
//   });
// };

// exports.updateDriver = (req, res) => {
//   const id = parseInt(req.params.id);

//   const driver = drivers.find(d => d.id === id);

//   if (driver) {
//     driver.name = req.body.name;
//     driver.city = req.body.city;

//     res.json({
//       message: "Driver updated",
//       driver
//     });
//   } else {
//     res.status(404).json({ message: "Driver not found" });
//   }
// };

// exports.deleteDriver = (req, res) => {
//   const id = parseInt(req.params.id);

//   const index = drivers.findIndex(d => d.id === id);

//   if (index !== -1) {
//     const deletedDriver = drivers.splice(index, 1);

//     res.json({
//       message: "Driver deleted",
//       deletedDriver
//     });
//   } else {
//     res.status(404).json({ message: "Driver not found" });
//   }
// };





const Driver = require("../models/Driver");

exports.getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addDriver = async (req, res) => {
  try {
    const driver = new Driver(req.body);
    await driver.save();

    res.json({
      message: "Driver added",
      driver
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateDriver = async (req, res) => {
  try {
    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: "Driver updated",
      driver
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteDriver = async (req, res) => {
  try {
    await Driver.findByIdAndDelete(req.params.id);

    res.json({
      message: "Driver deleted"
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


//  Controllers contain logic for API operations.