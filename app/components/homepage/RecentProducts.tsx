import RecentProductsPager from "./RecentProductsPager";
import { getLocalization } from "../../utils/getLocalization";
import getProducts from "../../utils/getProducts";

interface RecentProductsProps {
  count?: number; // themes per page
}

// Homepage themes section, laid out like the original AYA Templates shop page (4 columns, page numbers)
export default async function RecentProducts({ count = 12 }: RecentProductsProps) {
  const { labels } = getLocalization();
  const products = await getProducts();

  if (products.length === 0) {
    return <p className="text-center text-[#777] py-12">{labels.noProductsFound}</p>;
  }

  return (
    <section className="py-8">
      <div className="max-w-[1180px] mx-auto px-4 md:px-6">
        <h1 className="text-[34px] text-[var(--zen-heading)] mb-2 px-2">{labels.recentProducts}</h1>
        <RecentProductsPager products={products} pageSize={count} />
      </div>
    </section>
  );
}
