const crypto = require('crypto');
if (!globalThis.crypto) globalThis.crypto = crypto;

const mongoose = require('mongoose');

// Conéctate a tu base de datos de productos
const DB_URI = process.env.DB_URL || 'mongodb://localhost:27017/products';

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  size: String,
  description: String
});

const Product = mongoose.model('Product', productSchema);

const ropaDePrueba = [
  { name: "Camiseta Oversize Básica", price: 45000, category: "Camisetas", size: "M", description: "Camiseta de algodón cuello redondo" },
  { name: "Jeans Slim Fit Clásicos", price: 120000, category: "Pantalones", size: "32", description: "Jeans de mezclilla elasticada" },
  { name: "Chaqueta Denim Vintage", price: 180000, category: "Chaquetas", size: "L", description: "Chaqueta de mezclilla estilo retro" },
  { name: "Vestido Floral de Verano", price: 95000, category: "Vestidos", size: "S", description: "Vestido corto estampado para temporada cálida" },
  { name: "Buzo Hoodie con Capucha", price: 110000, category: "Buzos", size: "M", description: "Buzo afelpado cómodo para clima templado" }
];

async function poblarBaseDeDatos() {
  try {
    await mongoose.connect(DB_URI);
    console.log("Conectado a MongoDB...");

    await Product.deleteMany(); // Limpia registros anteriores
    await Product.insertMany(ropaDePrueba);

    console.log("¡Listo! Ropa de moda insertada con éxito.");
    process.exit();
  } catch (error) {
    console.error("Error al insertar datos:", error);
    process.exit(1);
  }
}

poblarBaseDeDatos();