import { ImageResponse } from "next/og";
import { SHOP } from "@/config/shop";

export const alt = SHOP.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Tarjeta que sale al compartir el enlace por WhatsApp o redes
export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: 80,
                    background: "#fdf1ea",
                    color: "#1c1917",
                }}
            >
                <div style={{ fontSize: 30, color: "#f2542d", fontWeight: 700 }}>
                    {SHOP.tagline.toUpperCase()}
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -3 }}>
                        {SHOP.name}
                    </div>
                    <div style={{ fontSize: 36, marginTop: 16, color: "#4a4540" }}>
                        Móviles libres · Reparaciones en el día
                    </div>
                </div>
                <div style={{ fontSize: 28 }}>{SHOP.address}</div>
            </div>
        ),
        size,
    );
}
