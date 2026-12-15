import { ProductList } from "@/types/products.types";
import "./PhoneCard.css";
import Image from "next/image";
import Link from "next/link";
import { getImageScaleClass } from "@/utils/product.helpers";

interface PhoneCardProps {
    phone: ProductList;
    variant?: string;
}

export default function PhoneCard({ phone, variant = "grid" }: PhoneCardProps) {
    const scaleClass = getImageScaleClass(phone.brand, phone.name);

    return (
        <Link
            href={`/phone/${phone.id}`}
            className={`phone-card ${variant === "grid" ? "grid-border" : ""} `}
        >
            <article className="phone-card-article">
                <div className={`phone-card-image-container ${scaleClass}`}>
                    {phone.badge && (
                        <span className="phone-card-badge">{phone.badge}</span>
                    )}
                    <Image
                        src={phone.imageUrl}
                        alt={phone.name}
                        fill
                        className="phone-image"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
                <div className="phone-card-info">
                    <div className="phone-card-title">
                        {" "}
                        <span className="shop-text fs-10 phone-card-brand">
                            {phone.brand}
                        </span>
                        <span className="shop-text fs-12">{phone.name}</span>
                    </div>
                    <span className="phone-card-price shop-text fs-12">
                        {phone.oldPrice && (
                            <s className="phone-card-old-price">
                                {phone.oldPrice} eur
                            </s>
                        )}
                        {phone.basePrice} eur
                    </span>
                </div>
            </article>
        </Link>
    );
}
