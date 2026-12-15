// Datos de la tienda (ficticia). Para cada cliente basta con cambiar este archivo.
export const SHOP = {
    name: "Móviles La Esquina",
    tagline: "Tu tienda de móviles de barrio",
    description:
        "Móviles nuevos y libres, reparaciones en el día y trato de barrio. Pásate por la tienda o pídelo por WhatsApp.",
    highlights: [
        { title: "2 años de garantía", text: "En todos los móviles nuevos" },
        { title: "Reparación en el día", text: "Pantallas y baterías en 1 hora" },
        { title: "Recogida en tienda", text: "Pídelo por WhatsApp y pasa a por él" },
        { title: "Te pasamos tus datos", text: "Fotos, contactos y WhatsApp, gratis" },
    ],
    // Precios orientativos de ejemplo
    repairs: [
        { name: "Cambio de pantalla", price: 59, time: "1 hora" },
        { name: "Cambio de batería", price: 39, time: "30 minutos" },
        { name: "Conector de carga", price: 35, time: "1 hora" },
        { name: "Cámara trasera", price: 45, time: "1 hora" },
        { name: "Tapa trasera", price: 39, time: "1 hora" },
        { name: "Diagnóstico", price: 0, time: "15 minutos" },
    ],
    address: "Calle Mayor 12, Madrid",
    phone: "600 000 000",
    whatsapp: "34600000000",
    hours: "Lunes a sábado · 10:00–14:00 y 17:00–20:30",
};

export function whatsappUrl(message: string) {
    return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
}
