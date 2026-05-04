const { v4 } = require("uuid")
const { read_file } = require("../fs/file-manager-js")

const getAllProducts = async(req,res) => {
   const products = read_file("product.json");

  res.status(200).json(products);
}


const addProduct = async(req,res) => {
 const { title, quantity } = req.body;

  const products = read_file("product.json");

  products.push({
    id:v4(),
    title,
    quantity,
  });
  write_file("product.json", products);

  res.status(200).json({
    message: "Added new product",
  });
}

// getOne
const getOneproduct = async(req,res) => {
  const { id } = req.params;

  const products = read_file("product.json");

  const foundedProduct = products.find((item) => item.id === id);

  if (!foundedProduct) {
    return status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json(foundedProduct);
}


// update
const updateProduct = async(req,res) => {
  const { id } = req.params;

  const { title, quantity } = req.body;

  const products = read_file("product.json");

  const foundedProduct = products.find((item) => item.id === id);

  if (!foundedProduct) {
    return status(404).json({
      message: "Product not found",
    });
  }

  products.forEach((item) => {
    if (item.id === id) {
      item.title === title ? title : item.title;
      item.quantity === quantity ? quantity : item.quantity;
    }
  });

  write_file("product.json", products);

  res.status(200).json({
    message: "Updated",
  });
}

// delete
const deleteProduct = async(req,res) => {
  const { id } = req.params;

  const products = read_file("product.json");

  const foundedProduct = products.find((item) => item.id === id);

  if (!foundedProduct) {
    return status(404).json({
      message: "Product not found",
    });
  }

  products.forEach((item, idx) => {
    if (item.id === id) {
      products.splice(idx, 1);
    }
  });

  write_file("product.json", products);
  res.status(200).json({
    message: "Deleted",
  });
}


module.exports = {
  getAllProducts,
  getOneproduct,
  addProduct,
  updateProduct,
  deleteProduct
}