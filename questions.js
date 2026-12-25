const THEMES = {
  fiesta: {
    name: "Fiesta",
    questions: [
      { question: "Dime algo que la gente hace en una fiesta", answers: [{ text: "Bailar", points: 35 }, { text: "Comer", points: 25 }, { text: "Beber", points: 20 }, { text: "Platicar", points: 12 }, { text: "Cantar", points: 8 }] },
      { question: "Dime algo que llevas a una fiesta", answers: [{ text: "Regalo", points: 30 }, { text: "Botana", points: 25 }, { text: "Bebida", points: 20 }, { text: "Globos", points: 15 }, { text: "Musica", points: 10 }] },
      { question: "Dime algo que hay en una fiesta infantil", answers: [{ text: "Pastel", points: 32 }, { text: "Globos", points: 26 }, { text: "Pinata", points: 20 }, { text: "Dulces", points: 14 }, { text: "Payaso", points: 8 }] },
      { question: "Dime algo que se rompe en una fiesta", answers: [{ text: "Pinata", points: 35 }, { text: "Globo", points: 25 }, { text: "Vaso", points: 20 }, { text: "Plato", points: 12 }, { text: "Botella", points: 8 }] },
      { question: "Dime algo que se baila en una fiesta", answers: [{ text: "Cumbia", points: 30 }, { text: "Salsa", points: 25 }, { text: "Reggaeton", points: 20 }, { text: "Bachata", points: 15 }, { text: "Quebradita", points: 10 }] },
      { question: "Dime algo que se come en una fiesta mexicana", answers: [{ text: "Tacos", points: 30 }, { text: "Tamales", points: 25 }, { text: "Pozole", points: 20 }, { text: "Enchiladas", points: 15 }, { text: "Guacamole", points: 10 }] },
      { question: "Dime algo que se toma en una fiesta", answers: [{ text: "Tequila", points: 30 }, { text: "Cerveza", points: 25 }, { text: "Refresco", points: 20 }, { text: "Mezcal", points: 15 }, { text: "Agua", points: 10 }] },
      { question: "Dime algo que se usa para decorar una fiesta", answers: [{ text: "Globos", points: 32 }, { text: "Mantel", points: 24 }, { text: "Flores", points: 20 }, { text: "Luces", points: 14 }, { text: "Serpentina", points: 10 }] },
      { question: "Dime algo que se hace antes de una fiesta", answers: [{ text: "Limpiar", points: 30 }, { text: "Comprar", points: 25 }, { text: "Invitar", points: 20 }, { text: "Cocinar", points: 15 }, { text: "Vestirse", points: 10 }] },
      { question: "Dime algo que se hace al final de una fiesta", answers: [{ text: "Despedirse", points: 30 }, { text: "Limpiar", points: 25 }, { text: "Recoger", points: 20 }, { text: "Dormir", points: 15 }, { text: "Pagar", points: 10 }] }
    ]
  },
  playa: {
    name: "Playa",
    questions: [
      { question: "Dime algo que llevas a la playa", answers: [{ text: "Toalla", points: 30 }, { text: "Traje de bano", points: 28 }, { text: "Protector solar", points: 22 }, { text: "Sombrilla", points: 12 }, { text: "Hielera", points: 8 }] },
      { question: "Dime algo que hay en la playa", answers: [{ text: "Arena", points: 35 }, { text: "Mar", points: 28 }, { text: "Sol", points: 20 }, { text: "Olas", points: 12 }, { text: "Conchas", points: 5 }] },
      { question: "Dime algo que haces en la playa", answers: [{ text: "Nadar", points: 32 }, { text: "Tomar sol", points: 26 }, { text: "Caminar", points: 18 }, { text: "Jugar", points: 14 }, { text: "Descansar", points: 10 }] },
      { question: "Dime algo que se come en la playa", answers: [{ text: "Mariscos", points: 32 }, { text: "Ceviche", points: 25 }, { text: "Helado", points: 18 }, { text: "Coco", points: 15 }, { text: "Tacos", points: 10 }] },
      { question: "Dime algo que se ve en el mar", answers: [{ text: "Peces", points: 30 }, { text: "Barcos", points: 25 }, { text: "Delfines", points: 20 }, { text: "Olas", points: 15 }, { text: "Tiburones", points: 10 }] },
      { question: "Dime algo que te puede pasar en la playa", answers: [{ text: "Quemadura", points: 30 }, { text: "Picadura", points: 25 }, { text: "Ahogarte", points: 20 }, { text: "Perder algo", points: 15 }, { text: "Broncearte", points: 10 }] },
      { question: "Dime algo que se usa en la playa", answers: [{ text: "Traje de bano", points: 30 }, { text: "Lentes", points: 25 }, { text: "Sombrero", points: 20 }, { text: "Sandalias", points: 15 }, { text: "Toalla", points: 10 }] },
      { question: "Dime algo que hay en un hotel de playa", answers: [{ text: "Alberca", points: 30 }, { text: "Restaurante", points: 25 }, { text: "Habitaciones", points: 20 }, { text: "Bar", points: 15 }, { text: "Spa", points: 10 }] },
      { question: "Dime algo que se escucha en la playa", answers: [{ text: "Olas", points: 35 }, { text: "Gaviotas", points: 25 }, { text: "Musica", points: 18 }, { text: "Gente", points: 12 }, { text: "Viento", points: 10 }] },
      { question: "Dime algo que se hace al regresar de la playa", answers: [{ text: "Ducharse", points: 30 }, { text: "Lavar ropa", points: 25 }, { text: "Descansar", points: 20 }, { text: "Contar fotos", points: 15 }, { text: "Dormir", points: 10 }] }
    ]
  },
  cocina: {
    name: "Cocina",
    questions: [
      { question: "Dime algo que hay en una cocina", answers: [{ text: "Estufa", points: 32 }, { text: "Refrigerador", points: 26 }, { text: "Microondas", points: 18 }, { text: "Licuadora", points: 14 }, { text: "Sarten", points: 10 }] },
      { question: "Dime algo que se usa para cocinar", answers: [{ text: "Sarten", points: 30 }, { text: "Olla", points: 25 }, { text: "Cuchillo", points: 20 }, { text: "Tabla", points: 15 }, { text: "Cuchara", points: 10 }] },
      { question: "Dime algo que se come en el desayuno", answers: [{ text: "Huevos", points: 32 }, { text: "Pan", points: 24 }, { text: "Cafe", points: 20 }, { text: "Frutas", points: 14 }, { text: "Cereal", points: 10 }] },
      { question: "Dime algo que se guarda en el refrigerador", answers: [{ text: "Leche", points: 30 }, { text: "Carne", points: 25 }, { text: "Verduras", points: 20 }, { text: "Frutas", points: 15 }, { text: "Huevos", points: 10 }] },
      { question: "Dime algo que se pica en la cocina", answers: [{ text: "Cebolla", points: 30 }, { text: "Tomate", points: 25 }, { text: "Chile", points: 20 }, { text: "Ajo", points: 15 }, { text: "Cilantro", points: 10 }] },
      { question: "Dime algo que se fríe", answers: [{ text: "Papas", points: 30 }, { text: "Pollo", points: 25 }, { text: "Huevos", points: 20 }, { text: "Platanos", points: 15 }, { text: "Queso", points: 10 }] },
      { question: "Dime algo que se hierve", answers: [{ text: "Agua", points: 35 }, { text: "Leche", points: 25 }, { text: "Huevos", points: 20 }, { text: "Pasta", points: 12 }, { text: "Frijoles", points: 8 }] },
      { question: "Dime algo que se unta en el pan", answers: [{ text: "Mantequilla", points: 30 }, { text: "Mermelada", points: 25 }, { text: "Mayonesa", points: 20 }, { text: "Crema", points: 15 }, { text: "Queso", points: 10 }] },
      { question: "Dime algo que se toma caliente", answers: [{ text: "Cafe", points: 32 }, { text: "Te", points: 25 }, { text: "Chocolate", points: 20 }, { text: "Atole", points: 15 }, { text: "Sopa", points: 8 }] },
      { question: "Dime algo que se usa para limpiar la cocina", answers: [{ text: "Jabon", points: 30 }, { text: "Trapeador", points: 25 }, { text: "Franela", points: 20 }, { text: "Escoba", points: 15 }, { text: "Esponja", points: 10 }] }
    ]
  },
  escuela: {
    name: "Escuela",
    questions: [
      { question: "Dime algo que hay en una escuela", answers: [{ text: "Salones", points: 32 }, { text: "Patio", points: 25 }, { text: "Biblioteca", points: 20 }, { text: "Direccion", points: 13 }, { text: "Banos", points: 10 }] },
      { question: "Dime algo que llevas a la escuela", answers: [{ text: "Mochila", points: 32 }, { text: "Cuadernos", points: 25 }, { text: "Lapices", points: 20 }, { text: "Libros", points: 14 }, { text: "Lonche", points: 9 }] },
      { question: "Dime algo que se hace en la escuela", answers: [{ text: "Estudiar", points: 35 }, { text: "Jugar", points: 25 }, { text: "Escribir", points: 18 }, { text: "Leer", points: 12 }, { text: "Platicar", points: 10 }] },
      { question: "Dime algo que se aprende en la escuela", answers: [{ text: "Matematicas", points: 30 }, { text: "Espanol", points: 25 }, { text: "Historia", points: 20 }, { text: "Ciencias", points: 15 }, { text: "Ingles", points: 10 }] },
      { question: "Dime algo que hay en un salon de clases", answers: [{ text: "Pizarron", points: 32 }, { text: "Bancas", points: 25 }, { text: "Escritorio", points: 20 }, { text: "Sillas", points: 13 }, { text: "Reloj", points: 10 }] },
      { question: "Dime algo que hace un maestro", answers: [{ text: "Ensenar", points: 35 }, { text: "Explicar", points: 25 }, { text: "Revisar", points: 20 }, { text: "Calificar", points: 12 }, { text: "Reganar", points: 8 }] },
      { question: "Dime algo que hace un alumno", answers: [{ text: "Estudiar", points: 32 }, { text: "Escribir", points: 25 }, { text: "Leer", points: 20 }, { text: "Preguntar", points: 13 }, { text: "Jugar", points: 10 }] },
      { question: "Dime algo que hay en un recreo", answers: [{ text: "Ninos", points: 32 }, { text: "Juegos", points: 25 }, { text: "Comida", points: 20 }, { text: "Ruido", points: 13 }, { text: "Correr", points: 10 }] },
      { question: "Dime algo que se usa para escribir", answers: [{ text: "Lapiz", points: 32 }, { text: "Pluma", points: 25 }, { text: "Borrador", points: 20 }, { text: "Cuaderno", points: 13 }, { text: "Goma", points: 10 }] },
      { question: "Dime algo que se hace al final del ano escolar", answers: [{ text: "Graduarse", points: 30 }, { text: "Festejar", points: 25 }, { text: "Vacaciones", points: 20 }, { text: "Despedirse", points: 15 }, { text: "Fotos", points: 10 }] }
    ]
  },
  familia: {
    name: "Familia",
    questions: [
      { question: "Dime algo que hace una familia junta", answers: [{ text: "Comer", points: 35 }, { text: "Ver tele", points: 25 }, { text: "Viajar", points: 18 }, { text: "Jugar", points: 12 }, { text: "Platicar", points: 10 }] },
      { question: "Dime un miembro de la familia", answers: [{ text: "Mama", points: 32 }, { text: "Papa", points: 28 }, { text: "Hermano", points: 18 }, { text: "Abuelo", points: 12 }, { text: "Tio", points: 10 }] },
      { question: "Dime algo que se celebra en familia", answers: [{ text: "Cumpleanos", points: 32 }, { text: "Navidad", points: 25 }, { text: "Bodas", points: 20 }, { text: "Bautizos", points: 13 }, { text: "Aniversarios", points: 10 }] },
      { question: "Dime algo que se come en una comida familiar", answers: [{ text: "Pozole", points: 30 }, { text: "Tamales", points: 25 }, { text: "Carne asada", points: 20 }, { text: "Arroz", points: 15 }, { text: "Ensalada", points: 10 }] },
      { question: "Dime algo que hace una mama", answers: [{ text: "Cocinar", points: 32 }, { text: "Cuidar", points: 25 }, { text: "Limpiar", points: 20 }, { text: "Trabajar", points: 13 }, { text: "Reganar", points: 10 }] },
      { question: "Dime algo que hace un papa", answers: [{ text: "Trabajar", points: 32 }, { text: "Proteger", points: 25 }, { text: "Jugar", points: 20 }, { text: "Ensenar", points: 13 }, { text: "Pagar", points: 10 }] },
      { question: "Dime algo que se hereda en una familia", answers: [{ text: "Apellido", points: 30 }, { text: "Casa", points: 25 }, { text: "Tradiciones", points: 20 }, { text: "Rasgos", points: 15 }, { text: "Negocio", points: 10 }] },
      { question: "Dime algo que se hace en un cumpleanos", answers: [{ text: "Cantar", points: 32 }, { text: "Pastel", points: 25 }, { text: "Regalos", points: 20 }, { text: "Pinata", points: 13 }, { text: "Fotos", points: 10 }] },
      { question: "Dime algo que causa problemas en una familia", answers: [{ text: "Dinero", points: 30 }, { text: "Peleas", points: 25 }, { text: "Herencia", points: 20 }, { text: "Celos", points: 15 }, { text: "Malentendidos", points: 10 }] },
      { question: "Dime algo que une a una familia", answers: [{ text: "Amor", points: 32 }, { text: "Respeto", points: 25 }, { text: "Comunicacion", points: 20 }, { text: "Tradiciones", points: 13 }, { text: "Apoyo", points: 10 }] }
    ]
  },
  camiones: {
    name: "Camiones de carga",
    questions: [
      { question: "Dime algo que lleva un camion de carga", answers: [{ text: "Mercancia de Tony", points: 35 }, { text: "Cajas", points: 25 }, { text: "Piñas", points: 18 }, { text: "Sandias", points: 12 }, { text: "Tarimas", points: 10 }] },
      { question: "Dime una parte de un camion de carga", answers: [{ text: "Cabina", points: 32 }, { text: "Camarote", points: 25 }, { text: "Llantas", points: 20 }, { text: "Motor", points: 13 }, { text: "Frenos", points: 10 }] },
      { question: "Dime algo que revisa un trailer antes de salir", answers: [{ text: "Llantas", points: 32 }, { text: "Aceite", points: 25 }, { text: "Frenos", points: 20 }, { text: "Luces", points: 13 }, { text: "Documentos", points: 10 }] },
      { question: "Dime algo que necesita un trailero en el camino", answers: [{ text: "Cafe", points: 30 }, { text: "Comida", points: 25 }, { text: "Gasolina", points: 20 }, { text: "Mapa", points: 15 }, { text: "Dinero", points: 10 }] },
      { question: "Dime un lugar donde se detiene un trailer", answers: [{ text: "Gasolinera", points: 32 }, { text: "Caseta", points: 25 }, { text: "Restaurante", points: 20 }, { text: "Parador", points: 13 }, { text: "Aduana", points: 10 }] },
      { question: "Dime algo que se transporta en un trailer", answers: [{ text: "Frutas", points: 30 }, { text: "Ganado", points: 25 }, { text: "Combustible", points: 20 }, { text: "Electrodomesticos", points: 15 }, { text: "Ropa", points: 10 }] },
      { question: "Dime un problema que puede tener un trailer", answers: [{ text: "Ponchadura", points: 32 }, { text: "Trafico", points: 25 }, { text: "Descompostura", points: 20 }, { text: "Lluvia", points: 13 }, { text: "Multa", points: 10 }] },
      { question: "Dime algo que se paga en un viaje de trailer", answers: [{ text: "Gasolina", points: 32 }, { text: "Casetas", points: 25 }, { text: "Comida", points: 20 }, { text: "Mantenimiento", points: 13 }, { text: "Permisos", points: 10 }] },
      { question: "Dime algo que se ve en una carretera", answers: [{ text: "Trailers", points: 32 }, { text: "Autos", points: 25 }, { text: "Senales", points: 20 }, { text: "Puestos", points: 13 }, { text: "Paisaje", points: 10 }] },
      { question: "Dime algo que hace un trailero en su trabajo", answers: [{ text: "Manejar", points: 35 }, { text: "Cargar", points: 25 }, { text: "Descargar", points: 18 }, { text: "Descansar", points: 12 }, { text: "Se emperica", points: 10 }] }
    ]
  },
  estados: {
    name: "Estados de la republica",
    questions: [
      { question: "Dime un estado de la republica mexicana", answers: [{ text: "Jalisco", points: 30 }, { text: "Veracruz", points: 25 }, { text: "Puebla", points: 20 }, { text: "Oaxaca", points: 15 }, { text: "Sonora", points: 10 }] },
      { question: "Dime algo tipico de Jalisco", answers: [{ text: "Tequila", points: 32 }, { text: "Mariachi", points: 25 }, { text: "Charros", points: 20 }, { text: "Birria", points: 13 }, { text: "Torta ahogada", points: 10 }] },
      { question: "Dime algo tipico de Oaxaca", answers: [{ text: "Mole", points: 32 }, { text: "Mezcal", points: 25 }, { text: "Tlayudas", points: 20 }, { text: "Alebriges", points: 13 }, { text: "Guelaguetza", points: 10 }] },
      { question: "Dime algo tipico de Veracruz", answers: [{ text: "Jarocho", points: 30 }, { text: "Cafe", points: 25 }, { text: "Mariscos", points: 20 }, { text: "Carnaval", points: 15 }, { text: "Vanilla", points: 10 }] },
      { question: "Dime algo tipico de Puebla", answers: [{ text: "Mole poblano", points: 32 }, { text: "Talavera", points: 25 }, { text: "Chiles en nogada", points: 20 }, { text: "Cemitas", points: 13 }, { text: "Volcanes", points: 10 }] },
      { question: "Dime algo tipico de Yucatan", answers: [{ text: "Cochinita", points: 32 }, { text: "Chichen Itza", points: 25 }, { text: "Panuchos", points: 20 }, { text: "Hammocks", points: 13 }, { text: "Cenotes", points: 10 }] },
      { question: "Dime algo tipico de Sonora", answers: [{ text: "Carne asada", points: 32 }, { text: "Tortillas sobaqueras", points: 25 }, { text: "Mariscos", points: 20 }, { text: "Desierto", points: 13 }, { text: "Coyotas", points: 10 }] },
      { question: "Dime algo tipico de Chiapas", answers: [{ text: "Cafe", points: 30 }, { text: "Ambar", points: 25 }, { text: "Palenque", points: 20 }, { text: "Tamales", points: 15 }, { text: "Selva", points: 10 }] },
      { question: "Dime algo tipico de Nuevo Leon", answers: [{ text: "Carne asada", points: 35 }, { text: "Machaca", points: 25 }, { text: "Cerro de la Silla", points: 18 }, { text: "Globos", points: 12 }, { text: "Tecate", points: 10 }] },
      { question: "Dime algo tipico de Michoacan", answers: [{ text: "Carnitas", points: 32 }, { text: "Morelia", points: 25 }, { text: "Mariposa monarca", points: 20 }, { text: "Aguacate", points: 13 }, { text: "Charanda", points: 10 }] }
    ]
  },
  camionero: {
    name: "Productos que consume un camionero",
    questions: [
      { question: "Dime algo que toma un camionero", answers: [{ text: "Cafe con perico", points: 35 }, { text: "Refresco", points: 25 }, { text: "Agua", points: 20 }, { text: "Un Moster", points: 12 }, { text: "Te", points: 8 }] },
      { question: "Dime algo que come un camionero en el camino", answers: [{ text: "Tacos", points: 30 }, { text: "Tortas", points: 25 }, { text: "Hamburguesas", points: 20 }, { text: "Tamales", points: 15 }, { text: "Hot dogs", points: 10 }] },
      { question: "Dime algo que lleva un camionero en la cabina", answers: [{ text: "La esposa", points: 30 }, { text: "Comida", points: 25 }, { text: "Pericos", points: 20 }, { text: "Mapa", points: 15 }, { text: "Celular", points: 10 }] },
      { question: "Dime algo que compra un camionero en la gasolinera", answers: [{ text: "Cafe", points: 32 }, { text: "Botana", points: 25 }, { text: "Refresco", points: 20 }, { text: "Agua", points: 13 }, { text: "Cigarros", points: 10 }] },
      { question: "Dime algo que come un camionero en un parador", answers: [{ text: "Sopa", points: 30 }, { text: "Carne asada", points: 25 }, { text: "Huevos", points: 20 }, { text: "Frijoles", points: 15 }, { text: "Ensalada", points: 10 }] },
      { question: "Dime algo dulce que consume un camionero", answers: [{ text: "Chocolate", points: 30 }, { text: "Galletas", points: 25 }, { text: "Dulces", points: 20 }, { text: "Pan dulce", points: 15 }, { text: "Helado", points: 10 }] },
      { question: "Dime algo que consume un camionero para mantenerse despierto", answers: [{ text: "Cafe", points: 35 }, { text: "Energetica", points: 25 }, { text: "Refresco", points: 20 }, { text: "Chicles", points: 12 }, { text: "Agua fria", points: 8 }] },
      { question: "Dime una botana que come un camionero", answers: [{ text: "Papas", points: 32 }, { text: "Cacahuates", points: 25 }, { text: "Chicharrones", points: 20 }, { text: "Galletas", points: 13 }, { text: "Semillas", points: 10 }] },
      { question: "Dime algo que consume un camionero en el invierno", answers: [{ text: "Cafe", points: 32 }, { text: "Sopa", points: 25 }, { text: "Chocolate caliente", points: 20 }, { text: "Atole", points: 13 }, { text: "Te", points: 10 }] },
      { question: "Dime algo que consume un camionero en el verano", answers: [{ text: "Agua", points: 32 }, { text: "Refresco", points: 25 }, { text: "Helado", points: 20 }, { text: "Cerveza", points: 13 }, { text: "Fruta", points: 10 }] }
    ]
  },
  mascotas: {
    name: "Mascotas",
    questions: [
      { question: "Dime una mascota comun", answers: [{ text: "Perro", points: 35 }, { text: "Gato", points: 28 }, { text: "Pez", points: 18 }, { text: "Hamster", points: 12 }, { text: "Ave", points: 7 }] },
      { question: "Dime algo que come un perro", answers: [{ text: "Croquetas", points: 35 }, { text: "Carne", points: 25 }, { text: "Hueso", points: 20 }, { text: "Sobras", points: 12 }, { text: "Premios", points: 8 }] },
      { question: "Dime algo que hace un gato", answers: [{ text: "Ronronear", points: 32 }, { text: "Dormir", points: 25 }, { text: "Rasgunar", points: 20 }, { text: "Saltar", points: 13 }, { text: "Cazar", points: 10 }] },
      { question: "Dime algo que necesita una mascota", answers: [{ text: "Comida", points: 32 }, { text: "Agua", points: 25 }, { text: "Cuidado", points: 20 }, { text: "Casa", points: 13 }, { text: "Vacunas", points: 10 }] },
      { question: "Dime algo que se usa para pasear a un perro", answers: [{ text: "Correa", points: 35 }, { text: "Collar", points: 25 }, { text: "Bolsas", points: 20 }, { text: "Bozal", points: 12 }, { text: "Juguete", points: 8 }] },
      { question: "Dime una mascota exotica", answers: [{ text: "Iguana", points: 30 }, { text: "Tortuga", points: 25 }, { text: "Serpiente", points: 20 }, { text: "Loro", points: 15 }, { text: "Aracnido", points: 10 }] },
      { question: "Dime algo que hace un perro cuando esta feliz", answers: [{ text: "Mueve la cola", points: 35 }, { text: "Ladra", points: 25 }, { text: "Salta", points: 20 }, { text: "Corre", points: 12 }, { text: "Juega", points: 8 }] },
      { question: "Dime un lugar donde se atiende a una mascota", answers: [{ text: "Veterinario", points: 35 }, { text: "Estetica", points: 25 }, { text: "Guarderia", points: 20 }, { text: "Refugio", points: 12 }, { text: "Tienda", points: 8 }] },
      { question: "Dime algo que se hace para cuidar a una mascota", answers: [{ text: "Banarlo", points: 30 }, { text: "Alimentarlo", points: 25 }, { text: "Pasearlo", points: 20 }, { text: "Vacunarlo", points: 15 }, { text: "Cepillarlo", points: 10 }] },
      { question: "Dime algo que causa problemas una mascota", answers: [{ text: "Ruido", points: 30 }, { text: "Pelo", points: 25 }, { text: "Suciedad", points: 20 }, { text: "Mordidas", points: 15 }, { text: "Destrozo", points: 10 }] }
    ]
  },
  excusas: {
    name: "Excusas tipicas por llegar tarde",
    questions: [
      { question: "Dime una excusa tipica por llegar tarde", answers: [{ text: "Trafico", points: 35 }, { text: "Se me paso la hora", points: 25 }, { text: "No sono el despertador", points: 20 }, { text: "Pinchadura", points: 12 }, { text: "Enfermedad", points: 8 }] },
      { question: "Dime algo que causa trafico", answers: [{ text: "Accidente", points: 32 }, { text: "Obra", points: 25 }, { text: "Manifestacion", points: 20 }, { text: "Lluvia", points: 13 }, { text: "Hora pico", points: 10 }] },
      { question: "Dime una excusa con el coche", answers: [{ text: "No arranca", points: 32 }, { text: "Pinchadura", points: 25 }, { text: "Sin gasolina", points: 20 }, { text: "Bateria", points: 13 }, { text: "Multa", points: 10 }] },
      { question: "Dime una excusa con el despertador", answers: [{ text: "No sono", points: 35 }, { text: "Se apago", points: 25 }, { text: "Lo apague dormido", points: 20 }, { text: "No tenia pila", points: 12 }, { text: "Se descompuso", points: 8 }] },
      { question: "Dime una excusa con la familia", answers: [{ text: "Enfermedad", points: 32 }, { text: "Emergencia", points: 25 }, { text: "Nino", points: 20 }, { text: "Visita", points: 13 }, { text: "Pendiente", points: 10 }] },
      { question: "Dime una excusa con el clima", answers: [{ text: "Lluvia", points: 35 }, { text: "Trafico", points: 25 }, { text: "Inundacion", points: 20 }, { text: "Calor", points: 12 }, { text: "Neblina", points: 8 }] },
      { question: "Dime una excusa con el trabajo", answers: [{ text: "Jefe", points: 30 }, { text: "Junta", points: 25 }, { text: "Pendiente", points: 20 }, { text: "Llamada", points: 15 }, { text: "Correo", points: 10 }] },
      { question: "Dime una excusa con el transporte", answers: [{ text: "Camion tarde", points: 32 }, { text: "Taxi", points: 25 }, { text: "Metro", points: 20 }, { text: "Combi", points: 13 }, { text: "Uber", points: 10 }] },
      { question: "Dime una excusa con el celular", answers: [{ text: "Sin bateria", points: 32 }, { text: "Sin saldo", points: 25 }, { text: "Se perdio", points: 20 }, { text: "No habia senal", points: 13 }, { text: "Se descompuso", points: 10 }] },
      { question: "Dime una excusa con la ropa", answers: [{ text: "No tengo que ponerme", points: 30 }, { text: "Se mancho", points: 25 }, { text: "No esta planchada", points: 20 }, { text: "Se rompio", points: 15 }, { text: "No encontre zapatos", points: 10 }] }
    ]
  },
  celular: {
    name: "Algo que revisas en el celular al despertar",
    questions: [
      { question: "Dime algo que revisas en el celular al despertar", answers: [{ text: "WhatsApp", points: 35 }, { text: "Redes sociales", points: 25 }, { text: "Hora", points: 20 }, { text: "Correo", points: 12 }, { text: "Noticias", points: 8 }] },
      { question: "Dime una red social que revisas al despertar", answers: [{ text: "Facebook", points: 32 }, { text: "Instagram", points: 25 }, { text: "TikTok", points: 20 }, { text: "Twitter", points: 13 }, { text: "Snapchat", points: 10 }] },
      { question: "Dime algo que ves en el celular al despertar", answers: [{ text: "Mensajes", points: 35 }, { text: "Notificaciones", points: 25 }, { text: "Hora", points: 20 }, { text: "Clima", points: 12 }, { text: "Noticias", points: 8 }] },
      { question: "Dime una app que abres al despertar", answers: [{ text: "WhatsApp", points: 35 }, { text: "Instagram", points: 25 }, { text: "Facebook", points: 20 }, { text: "TikTok", points: 12 }, { text: "Correo", points: 8 }] },
      { question: "Dime algo que haces en el celular al despertar", answers: [{ text: "Ver mensajes", points: 35 }, { text: "Revisar hora", points: 25 }, { text: "Ver redes", points: 20 }, { text: "Leer noticias", points: 12 }, { text: "Ver clima", points: 8 }] },
      { question: "Dime algo que te llega al celular al despertar", answers: [{ text: "Mensajes", points: 35 }, { text: "Notificaciones", points: 25 }, { text: "Correos", points: 20 }, { text: "Recordatorios", points: 12 }, { text: "Llamadas", points: 8 }] },
      { question: "Dime una notificacion tipica al despertar", answers: [{ text: "WhatsApp", points: 35 }, { text: "Correo", points: 25 }, { text: "Facebook", points: 20 }, { text: "Banco", points: 12 }, { text: "Juego", points: 8 }] },
      { question: "Dime algo que buscas en el celular al despertar", answers: [{ text: "Hora", points: 32 }, { text: "Clima", points: 25 }, { text: "Mensajes", points: 20 }, { text: "Noticias", points: 13 }, { text: "Trafico", points: 10 }] },
      { question: "Dime algo que apagas en el celular al despertar", answers: [{ text: "Alarma", points: 35 }, { text: "Sonido", points: 25 }, { text: "Modo avion", points: 20 }, { text: "Notificaciones", points: 12 }, { text: "Datos", points: 8 }] },
      { question: "Dime algo que miras en el celular antes de levantarte", answers: [{ text: "Hora", points: 35 }, { text: "Mensajes", points: 25 }, { text: "Redes", points: 20 }, { text: "Noticias", points: 12 }, { text: "Clima", points: 8 }] }
    ]
  },
  infantil: {
    name: "Cosas que no pueden faltar en una fiesta infantil",
    questions: [
      { question: "Dime algo que no puede faltar en una fiesta infantil", answers: [{ text: "Pastel", points: 35 }, { text: "Pinata", points: 25 }, { text: "Globos", points: 20 }, { text: "Dulces", points: 12 }, { text: "Regalos", points: 8 }] },
      { question: "Dime algo que se come en una fiesta infantil", answers: [{ text: "Pastel", points: 35 }, { text: "Dulces", points: 25 }, { text: "Botana", points: 20 }, { text: "Pizza", points: 12 }, { text: "Gelatina", points: 8 }] },
      { question: "Dime algo que se rompe en una fiesta infantil", answers: [{ text: "Pinata", points: 35 }, { text: "Globos", points: 25 }, { text: "Platos", points: 20 }, { text: "Vasos", points: 12 }, { text: "Juguetes", points: 8 }] },
      { question: "Dime algo que hay en una fiesta infantil", answers: [{ text: "Ninos", points: 35 }, { text: "Globos", points: 25 }, { text: "Musica", points: 20 }, { text: "Juegos", points: 12 }, { text: "Payaso", points: 8 }] },
      { question: "Dime algo que se usa para decorar una fiesta infantil", answers: [{ text: "Globos", points: 35 }, { text: "Serpentina", points: 25 }, { text: "Mantel", points: 20 }, { text: "Tematica", points: 12 }, { text: "Luces", points: 8 }] },
      { question: "Dime un juego de fiesta infantil", answers: [{ text: "Pinata", points: 35 }, { text: "Sillas musicales", points: 25 }, { text: "Ponle la cola", points: 20 }, { text: "Carrera de sacos", points: 12 }, { text: "Globos", points: 8 }] },
      { question: "Dime algo que se da en una fiesta infantil", answers: [{ text: "Dulces", points: 35 }, { text: "Pastel", points: 25 }, { text: "Regalos", points: 20 }, { text: "Recuerdos", points: 12 }, { text: "Globos", points: 8 }] },
      { question: "Dime un personaje tipico de fiesta infantil", answers: [{ text: "Payaso", points: 35 }, { text: "Superheroe", points: 25 }, { text: "Princesa", points: 20 }, { text: "Mago", points: 12 }, { text: "Robot", points: 8 }] },
      { question: "Dime algo que se escucha en una fiesta infantil", answers: [{ text: "Musica", points: 35 }, { text: "Risas", points: 25 }, { text: "Gritos", points: 20 }, { text: "Cantos", points: 12 }, { text: "Globos", points: 8 }] },
      { question: "Dime algo que se hace en una fiesta infantil", answers: [{ text: "Jugar", points: 35 }, { text: "Cantar", points: 25 }, { text: "Bailar", points: 20 }, { text: "Comer", points: 12 }, { text: "Abrir regalos", points: 8 }] }
    ]
  },
  anadelia: {
    name: "Mascotas de Ana Delia",
    questions: [
      {
        question: "Menciona un nombre de una mascota de Ana Delia",
        answers: [
          { text: "Nala", points: 35 },
          { text: "Canek", points: 25 },
          { text: "Chuviduvis", points: 20 },
          { text: "Bagheera", points: 12 },
          { text: "Draco", points: 8 }
        ]
      }
    ]
  }
};