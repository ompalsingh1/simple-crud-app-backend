const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/productmodel.js");
const productRoute = require("./routes/product.route.js");
// const { ClientSession } = require("mongodb");
const app = express();


//  middleware
app.use(express.json());

//routes

app.use("/api/products",productRoute);




app.get("/", (req, res) => {
  res.send(" hello from node in the server");
});

// app.get("/api/products", async (req, res) => {
//   try {
//     const products = await Products.find({});
//     res.status(200).json(products);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// app.get("/api/products/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const products = await Products.findById(id);
//     res.status(200).json(products);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// app.post("/api/products", async (req, res) => {
//   try {
//     const product = await Products.create(req.body);
//     res.status(200).json(product);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // update products

// app.put("/api/products/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const product = await Products.findByIdAndUpdate(id, req.body);

//     if (!product) {
//       return res.status(404).json({ message: "product not found " });
//     }

//     const updatedProduct = await Products.findById(id);
//     res.status(200).json(updatedProduct);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // delete a product


// app.delete("/api/products/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const product = await Products.findByIdAndDelete(id);

//     if (!product) {
//       return res.status(404).json({ message: "product not found " });

//     }

//     res.status(200).json({message: "Product deleted successfully"});
    
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

mongoose
  .connect("mongodb://127.0.0.1:27017/productdb")
  .then(() => {
    console.log("connected to the database of mongoose");
    app.listen(3000, () => {
      console.log("server is running on port 3000");
    });
  })

  .catch(() => {
    console.log("connection error !!");
  });
