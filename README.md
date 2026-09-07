# Tienda de Ropa Deportiva — Arquitectura de Microservicios

Este proyecto implementa una arquitectura basada en microservicios desacoplados para una tienda de ropa deportiva, utilizando el patrón **API Gateway**, desarrollada para la asignatura de Énfasis I.

## 🏗️ Arquitectura y Componentes

La solución está construida bajo el principio de autonomía de servicios (*Database per Service*):

- **API Gateway (Puerto 8000):** Punto único de entrada (Reverse Proxy) que gestiona el enrutamiento centralizado y políticas de CORS hacia los microservicios internos.
- **Microservicio Products (Puerto 8002):** Catálogo de ropa deportiva (camisetas dry-fit, leggings, shorts, chaquetas), persistencia NoSQL y validación de inventario.
- **Microservicio Customers (Puerto 8001):** Gestión de clientes, perfiles y autenticación desacoplada.
- **Microservicio Shopping (Puerto 8003):** Gestión de pedidos, carrito y checkout.
- **Base de Datos (MongoDB - Puerto 27017):** Bases de datos NoSQL dedicadas para cada servicio (`products`, `customers_db`, `shopping_db`).
- **Frontend de Ropa Deportiva:** Panel web interactivo conectado directamente al API Gateway en el puerto `8000`.

## 📊 Estado de los Servicios

| Servicio | Puerto | Base de Datos | Estado |
| :--- | :--- | :--- | :--- |
| **API Gateway** | `8000` | N/A (Reverse Proxy) | ✅ En funcionamiento |
| **Products (Ropa Deportiva)** | `8002` | `products` (MongoDB) | ✅ En funcionamiento |
| **Customers** | `8001` | `customers_db` | ✅ En funcionamiento |
| **Shopping** | `8003` | `shopping_db` | ✅ En funcionamiento |
| **Frontend Web** | Servidor local | N/A (Consume Gateway) | ✅ Conectado al Gateway |

## 🧪 Pruebas Automatizadas (Unitarias y de Integración)

El microservicio de productos cuenta con una suite completa de pruebas unitarias y de integración utilizando **Jest**, **Supertest** y bases de datos en memoria (**mongodb-memory-server**), garantizando cobertura sin alterar la base de datos de desarrollo.

Para ejecutar las pruebas:
```bash
cd products
npm test
```

## 🚀 Guía de Ejecución en Paralelo (Terminal de Ubuntu)

### 1. Iniciar MongoDB
```bash
sudo systemctl start mongod
```

### 2. Poblar Catálogo Inicial de Ropa Deportiva
```bash
cd products
npm run seed
```

### 3. Iniciar Microservicios Backend
- **Pestaña 1 (API Gateway):** `cd gateway && npm start` (Puerto 8000)
- **Pestaña 2 (Products):** `cd products && npm start` (Puerto 8002)
- **Pestaña 3 (Customers):** `cd customers && npm start` (Puerto 8001)
- **Pestaña 4 (Shopping):** `cd shopping && npm start` (Puerto 8003)

### 4. Iniciar Frontend
- **Pestaña 5 (Frontend):** `cd ~/frontend-proyecto && python3 -m http.server 5500`
  Abrir en el navegador: `http://localhost:5500`

## 🔍 Verificación de Endpoints (vía API Gateway)
- **Estado del Gateway:** `GET http://localhost:8000/`
- **Listar Catálogo de Ropa Deportiva:** `GET http://localhost:8000/products`
- **Crear Producto:** `POST http://localhost:8000/products/create`
- **Microservicio Clientes:** `GET http://localhost:8000/customer` o `/customers`
- **Microservicio Compras:** `GET http://localhost:8000/shopping`
