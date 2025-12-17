// ================================
// DATA.JS – PRODUCTOS (FORMATO JSON)
// Proyecto Ecommerce Cool Center
// ================================

// Arreglo de productos (20 productos, 8+ características cada uno)

const products = [
  {
    id: 1,
    name: "Smartphone Galaxy A15",
    price: 7999,
    category: "Smartphones",
    brand: "Samsung",
    model: "A15",
    color: "Negro",
    stock: 15,
    description: "Smartphone rápido con excelente batería",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 2,
    name: "iPhone 12",
    price: 14500,
    category: "Smartphones",
    brand: "Apple",
    model: "12",
    color: "Blanco",
    stock: 8,
    description: "Potencia y diseño premium",
    image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7"
  },
  {
    id: 3,
    name: "Laptop HP Pavilion",
    price: 15499,
    category: "Laptops",
    brand: "HP",
    model: "Pavilion 15",
    color: "Gris",
    stock: 10,
    description: "Ideal para estudio y trabajo",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  {
    id: 4,
    name: "Laptop Lenovo IdeaPad",
    price: 13999,
    category: "Laptops",
    brand: "Lenovo",
    model: "IdeaPad 3",
    color: "Azul",
    stock: 12,
    description: "Rendimiento eficiente para tareas diarias",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d8"
  },
  {
    id: 5,
    name: "Audífonos Sony",
    price: 1299,
    category: "Audio",
    brand: "Sony",
    model: "WH-1000",
    color: "Negro",
    stock: 20,
    description: "Sonido envolvente y cancelación de ruido",
    image: "https://images.unsplash.com/photo-1585386959984-a4155228f7f4"
  },
  {
    id: 6,
    name: "Audífonos JBL",
    price: 999,
    category: "Audio",
    brand: "JBL",
    model: "Tune 510",
    color: "Azul",
    stock: 25,
    description: "Audio potente y cómodo",
    image: "https://images.unsplash.com/photo-1583225272826-6c52a8bb9a2d"
  },
  {
    id: 7,
    name: "Smartwatch Xiaomi",
    price: 2199,
    category: "Wearables",
    brand: "Xiaomi",
    model: "Mi Watch",
    color: "Negro",
    stock: 18,
    description: "Monitoreo de salud y actividad",
    image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f"
  },
  {
    id: 8,
    name: "Apple Watch SE",
    price: 5499,
    category: "Wearables",
    brand: "Apple",
    model: "SE",
    color: "Plata",
    stock: 7,
    description: "Elegante y funcional",
    image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f"
  },
  {
    id: 9,
    name: "Tablet Samsung",
    price: 6999,
    category: "Tablets",
    brand: "Samsung",
    model: "Tab A8",
    color: "Gris",
    stock: 9,
    description: "Pantalla amplia y fluida",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
  },
  {
    id: 10,
    name: "Tablet Lenovo",
    price: 5999,
    category: "Tablets",
    brand: "Lenovo",
    model: "M10",
    color: "Negro",
    stock: 11,
    description: "Ideal para entretenimiento",
    image: "https://images.unsplash.com/photo-1587614382346-acd2db5d91d5"
  },
  {
    id: 11,
    name: "Teclado Mecánico",
    price: 1499,
    category: "Accesorios",
    brand: "Redragon",
    model: "K552",
    color: "Negro",
    stock: 30,
    description: "Teclas mecánicas para gaming",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    id: 12,
    name: "Mouse Gamer",
    price: 799,
    category: "Accesorios",
    brand: "Logitech",
    model: "G203",
    color: "Negro",
    stock: 35,
    description: "Alta precisión",
    image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc"
  },
  {
    id: 13,
    name: "Monitor LG 24\"",
    price: 4599,
    category: "Monitores",
    brand: "LG",
    model: "24MK",
    color: "Negro",
    stock: 6,
    description: "Full HD IPS",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf"
  },
  {
    id: 14,
    name: "Monitor Samsung 27\"",
    price: 6899,
    category: "Monitores",
    brand: "Samsung",
    model: "T35F",
    color: "Negro",
    stock: 5,
    description: "Alta resolución",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    id: 15,
    name: "Disco Duro 1TB",
    price: 1199,
    category: "Almacenamiento",
    brand: "Seagate",
    model: "Expansion",
    color: "Negro",
    stock: 22,
    description: "Almacenamiento portátil",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d8"
  },
  {
    id: 16,
    name: "Memoria USB 64GB",
    price: 299,
    category: "Almacenamiento",
    brand: "Kingston",
    model: "DataTraveler",
    color: "Plateado",
    stock: 40,
    description: "Compacta y rápida",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d8"
  },
  {
    id: 17,
    name: "Bocina Bluetooth",
    price: 1899,
    category: "Audio",
    brand: "JBL",
    model: "Flip 5",
    color: "Rojo",
    stock: 14,
    description: "Sonido potente",
    image: "https://images.unsplash.com/photo-1585386959984-a4155228f7f4"
  },
  {
    id: 18,
    name: "Cámara Web HD",
    price: 999,
    category: "Accesorios",
    brand: "Logitech",
    model: "C270",
    color: "Negro",
    stock: 16,
    description: "Videollamadas nítidas",
    image: "https://images.unsplash.com/photo-1587614382346-acd2db5d91d5"
  },
  {
    id: 19,
    name: "Router WiFi",
    price: 1299,
    category: "Redes",
    brand: "TP-Link",
    model: "Archer C6",
    color: "Negro",
    stock: 13,
    description: "Conexión estable",
    image: "https://images.unsplash.com/photo-1555617117-08c52a7a1a93"
  },
  {
    id: 20,
    name: "Power Bank 10000mAh",
    price: 699,
    category: "Accesorios",
    brand: "Xiaomi",
    model: "Mi Power",
    color: "Blanco",
    stock: 28,
    description: "Carga portátil",
    image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7"
  }
];

// NOTA: Este archivo solo contiene los datos (JSON)
// La lógica para mostrar productos y carrito se maneja en app.js
