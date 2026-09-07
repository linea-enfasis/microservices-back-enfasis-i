const crypto = require('crypto');
if (!globalThis.crypto) globalThis.crypto = crypto;

const mongoose = require('mongoose');

// Conéctate a tu base de datos de productos
const DB_URI = process.env.DB_URL || 'mongodb://localhost:27017/products';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  desc: { type: String },
  description: { type: String },
  type: { type: String, default: 'ropa deportiva' },
  category: { type: String },
  size: { type: String },
  price: { type: Number, required: true },
  unit: { type: Number, default: 20 },
  available: { type: Boolean, default: true },
  image: { type: String }
}, { timestamps: true });

const Product = mongoose.models.product || mongoose.model('product', productSchema);

const ropaDePrueba = [
  { 
    name: "Camiseta Dry-Fit Running Pro", 
    price: 55000, 
    type: "ropa deportiva", 
    category: "Camisetas", 
    size: "M", 
    desc: "Camiseta transpirable anti-sudor con secado rápido", 
    description: "Camiseta transpirable anti-sudor con secado rápido", 
    unit: 25, 
    available: true, 
    image: "https://s.alicdn.com/@sc04/kf/H4b54deae8ac047538657d3af4b00d08a6/Customized-Logo-Wholesale-Men-s-Eco-Friendly-Knitted-Quick-Drying-Sports-Dry-Fit-Breathable-Sweat-Absorbing-Neck-T-shirt.jpg_300x300.jpg" 
  },
  { 
    name: "Leggings de Compresión High-Waist", 
    price: 85000, 
    type: "ropa deportiva", 
    category: "Leggings", 
    size: "S", 
    desc: "Mallas elásticas con soporte muscular para entrenamiento intenso", 
    description: "Mallas elásticas con soporte muscular para entrenamiento intenso", 
    unit: 18, 
    available: true, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj1yc8wBaWArNfoEl2z47t9O6OwSzeUlqI110ESdM0Pw&s=10" 
  },
  { 
    name: "Shorts de Entrenamiento Breathable", 
    price: 42000, 
    type: "ropa deportiva", 
    category: "Shorts", 
    size: "L", 
    desc: "Pantalón corto ultraligero con bolsillos con cremallera", 
    description: "Pantalón corto ultraligero con bolsillos con cremallera", 
    unit: 30, 
    available: true, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd3h1YkYr7pgHUMbAUCBcu5flDTFNe1aBYxs6N5D5gKg&s=10" 
  },
  { 
    name: "Chaqueta Rompevientos Reflectiva", 
    price: 145000, 
    type: "ropa deportiva", 
    category: "Chaquetas", 
    size: "XL", 
    desc: "Chaqueta cortavientos e impermeable para running y ciclismo nocturno", 
    description: "Chaqueta cortavientos e impermeable para running y ciclismo nocturno", 
    unit: 12, 
    available: true, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL_KClqe0Cn2EQbUJQPGsD6PF-98p0gZoieMKI57qTZA&s=10" 
  },
  { 
    name: "Hoodie Deportivo Térmico", 
    price: 115000, 
    type: "ropa deportiva", 
    category: "Buzos", 
    size: "M", 
    desc: "Buzo deportivo afelpado con capucha para calentamiento y frío", 
    description: "Buzo deportivo afelpado con capucha para calentamiento y frío", 
    unit: 15, 
    available: true, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGbHp1hqhXmbANXReT_PsU35nSXMZrPvHq85A7MNPADQ&s=10" 
  },
  { 
    name: "Top Deportivo Alto Impacto", 
    price: 60000, 
    type: "ropa deportiva", 
    category: "Tops", 
    size: "M", 
    desc: "Sujetador deportivo con soporte ergonómico para crossfit y cardio", 
    description: "Sujetador deportivo con soporte ergonómico para crossfit y cardio", 
    unit: 22, 
    available: true, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-Y9YaU6epPBE169AVV5sJ4yUNzn8VhB_2FQS07AsfLg&s=10" 
  }
];

async function poblarBaseDeDatos() {
  try {
    await mongoose.connect(DB_URI);
    console.log("Conectado a MongoDB...");

    await Product.deleteMany(); // Limpia registros anteriores
    await Product.insertMany(ropaDePrueba);

    console.log("Datos de prueba cargados correctamente.");
    process.exit();
  } catch (error) {
    console.error("Error al insertar datos:", error);
    process.exit(1);
  }
}

poblarBaseDeDatos();