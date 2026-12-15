// Datos de la tienda (ficticia). Para cada cliente basta con cambiar este archivo.
export const SHOP = {
    name: "Móviles La Esquina",
    tagline: "Tu tienda de móviles de barrio",
    description:
        "Móviles nuevos y libres, reparaciones en el día y trato de barrio. Pásate por la tienda o pídelo por WhatsApp.",
    services: [
        "Móviles libres al mejor precio",
        "Reparación de pantallas y baterías en el día",
        "Te pasamos los datos de tu móvil antiguo",
    ],
    address: "Calle Mayor 12, Madrid",
    phone: "600 000 000",
    whatsapp: "34600000000",
    hours: "Lunes a sábado · 10:00–14:00 y 17:00–20:30",
};

export function whatsappUrl(message: string) {
    return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
}
