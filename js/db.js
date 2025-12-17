// ================================
// DB.JS – CONFIGURACIÓN INDEXEDDB
// ================================

let db;

const request = indexedDB.open("CoolCenterDB", 1);

request.onupgradeneeded = (e) => {
  db = e.target.result;
  db.createObjectStore("users", { keyPath: "email" });
};

request.onsuccess = (e) => {
  db = e.target.result;
};

request.onerror = () => {
  console.error("Error al abrir IndexedDB");
};
