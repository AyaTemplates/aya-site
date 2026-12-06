"use client";

import Link from "next/link";
import Image from "next/image";
import { getCurrencySymbol } from "../../utils/getCurrencySymbol";
import { Product } from "../../../types/Product";
import { useAppDispatch } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { useLocalization } from "../../context/LocalizationContext";
import { showMiniCart } from "../../utils/MiniCartController";

interface ProductCardProps {
  product: Product;
}

// AYA Templates shop item: square mockup image, title below, price, small purple button
export default function ProductCard({ product }: ProductCardProps) {
  const effectivePrice = parseFloat(product.SalePrice || product.RegularPrice);
  const isFree = effectivePrice === 0;
  const hasDiscount =
    !!product.SalePrice && parseFloat(product.SalePrice) < parseFloat(product.RegularPrice);
  const currencySymbol = getCurrencySymbol(product.Currency);
  const dispatch = useAppDispatch();
  const { labels } = useLocalization();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    window.scrollTo({ top: 0, behavior: "smooth" });
    showMiniCart();
  };

  return (
    <div className="flex flex-col items-center text-center">
      <Link href={`/product/${product.Slug}`} className="group block w-full">
        <div className="w-full mx-auto overflow-hidden">
          <Image
            src={product.FeatureImageURL}
            alt={product.Title}
            width={800}
            height={800}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
            className="w-full aspect-square object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <h2 className="mt-3 text-[15px] leading-snug text-[#333] group-hover:text-[var(--zen-green)] transition-colors min-h-[3em] px-1">
          {product.Title}
        </h2>
      </Link>

      <div className="mt-2 text-[16px]">
        {isFree ? (
          <span className="text-[var(--zen-green-dark)]">FREE</span>
        ) : hasDiscount ? (
          <>
            <span className="text-[#999] line-through mr-2">
              {currencySymbol}
              {product.RegularPrice}
            </span>
            <span className="text-[var(--zen-heading)]">
              {currencySymbol}
              {product.SalePrice}
            </span>
          </>
        ) : (
          <span className="text-[var(--zen-heading)]">
            {currencySymbol}
            {product.RegularPrice}
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {isFree && product.DownloadURL ? (
          <a href={product.DownloadURL} target="_blank" rel="noopener noreferrer" className="btn-zen !text-[13px] !px-3 !py-1.5">
            Download
          </a>
        ) : !isFree ? (
          <button onClick={handleAddToCart} className="btn-zen !text-[13px] !px-3 !py-1.5">
            {labels.addToCart || "Add to Cart"}
          </button>
        ) : null}

        {product.DemoURL && (
          <a href={product.DemoURL} target="_blank" rel="noopener noreferrer" className="btn-zen-grey !text-[13px] !px-3 !py-1.5">
            {labels.livePreview || "Live Preview"}
          </a>
        )}
      </div>
    </div>
  );
}
