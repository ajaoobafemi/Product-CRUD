const express = require("express");

const app = express();

const PORT = 3000;

const products = [
  {
    id: 1,
    name: "Samsung Galaxy S24",
    price: 850000,
    description: "Samsung flagship smartphone",
    category: "Electronics",
    brand: "Samsung",
    quantity: 15,
    color: "Black",
    size: "Standard",
    sku: "SAM-S24-001",
    inStock: true
    },
  {
    id: 2,
    name: "HP Laptop",
    price: 650000,
    description: "HP laptop for everyday computing",
    category: "Computers",
    brand: "HP",
    quantity: 8,
    color: "Silver",
    size: "15 inch",
    sku: "HP-15-002",
    inStock: true
  }
];


// Middleware
app.use(express.json());

// First route
app.get("/", (req, res) => {
    res.send("Welcome to my first API!");
});

app.get("/products", (req, res) => {
  res.status(200).json(products);
});

app.get("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);
  if (!product){
    return res.status(404).json({message: "Product not found"})
  }
  else{
    res.status(200).json(product)};
});

app.post("/products", (req, res) => {
  const newProduct = {
    id: products.length + 1,
    ...req.body
  };
  products.push(newProduct);
  res.status(201).json({
    message: "Product created successfully", 
    product: newProduct
  });
});

app.put("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const productIndex = products.findIndex((item) => item.id === productId);
  if (productIndex === -1) {
    return res.status(404).json({message: "Product not found"});
  }
  else{
    products[productIndex] = {
    id: productId,
    ...req.body
  };

  res.status(200).json({message: "Product updated successfully", 
                                  product: products[productIndex]});
  }
});

app.patch("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);
  if (!product){
    return res.status(404).json({message: "Product not found"});
  }
  else{
    Object.assign(product, req.body);
    res.status(200).json({message: "Product updated successfully",
                          product: product});
  }
})

app.delete("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const productIndex = products.findIndex((item) => item.id === productId);
  if (productIndex === -1){
    return res.status(404).json({message: "Product not found"});
  }
  else{
    const deletedProduct = products.splice(productIndex, 1);
    res.status(200).json({message: "Product deleted successfully",
                          product: deletedProduct[0]});
  }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});