import Link from "next/link";

export default function NotFound() {
    return (
        <div
            className="shop-container"
            style={{ textAlign: "center", padding: "100px 0" }}
        >
            <h2 className="shop-text fs-20 uppercase">Página no encontrada</h2>
            <p className="shop-text fs-14" style={{ margin: "20px 0" }}>
                Este móvil no existe o ya no está en el catálogo.
            </p>
            <Link
                href="/"
                className="shop-btn shop-text fs-12"
                style={{ display: "inline-block", marginTop: "20px" }}
            >
                Ver todos los móviles
            </Link>
        </div>
    );
}
