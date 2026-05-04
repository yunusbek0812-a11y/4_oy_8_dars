const { v4 } = require("uuid");
const { read_file, write_file } = require("../fs/file-manager");

// Car
const getAllCar = async (req, res) => {
  const cars = read_file("car.json");

  res.status(200).json(cars);
};

const addCar = async (req, res) => {
  const { brand, model, year } = req.body;

  const cars = read_file("car.json");

  cars.push({
    id: v4(),
    brand,
    model,
    year,
  });
  write_file("car.json", cars);

  res.status(200).json({
    message: "Added new car",
  });
};

const getOneCar = async (req, res) => {
  const { id } = req.params;

  const cars = read_file("car.json");

  const foundedCar = cars.find((item) => item.id === id);

  if (!foundedCar) {
    return status(404).json({
      message: "Car not found",
    });
  }

  res.status(200).json(foundedCar);
};

const updateCar = async (req, res) => {
  const { id } = req.params;

  const { brand, model, year } = req.body;

  const cars = read_file("car.json");

  const foundedCar = cars.find((item) => item.id === id);

  if (!foundedCar) {
    return status(404).json({
      message: "Car not found",
    });
  }

  cars.forEach((item) => {
    if (item.id === id) {
      item.model === model ? model : item.model;
      item.year === year ? year : item.year;
    }
  });

  write_file("car.json", cars);

  res.status(200).json({
    message: "Updated",
  });
};

// delete
const deleteCar = async (req, res) => {
  const { id } = req.params;

  const cars = read_file("car.json");

  const foundedCar = cars.find((item) => item.id === id);

  if (!foundedCar) {
    return status(404).json({
      message: "Car not found",
    });
  }

  cars.forEach((item, idx) => {
    if (item.id === id) {
      cars.splice(idx, 1);
    }
  });

  write_file("car.json", cars);
  res.status(200).json({
    message: "Deleted",
  });
};

module.exports = {
  getAllCar,
  getOneCar,
  addCar,
  updateCar,
  deleteCar,
};
