import React from "react";
import ProductCard from "../components/ProductCard";
import AddProductForm from "../components/AddProductForm";
import { sampleProducts } from "../data/products";
// import { useSelector } from "react-redux";

export default function Home() {
  const [products, setProducts] = React.useState(sampleProducts);
  //   const products = useSelector((state) => state.products);

  function handleAdd(newProduct) {
    const next = {
      id: Date.now(),
      ...newProduct,
      desc: newProduct.desc || "New product",
    };
    setProducts((prev) => [next, ...prev]);
  }

  function handleBuy(p) {
    alert(`Buying: ${p.name}`);
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-950/80 p-6 ring-1 ring-white/5">
          <div className="grid grid-cols-12 gap-6">
            {/* LEFT */}
            <div className="col-span-12 lg:col-span-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {products.slice(0, 8).map((p) => (
                  <ProductCard key={p.id} product={p} onBuy={handleBuy} />
                ))}
              </div>

              {/* แถวล่าง (กันไว้เหมือนภาพตัวอย่าง) */}
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {products.slice(2, 4).map((p) => (
                  <ProductCard key={p.id} product={p} onBuy={handleBuy} />
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="col-span-12 lg:col-span-4">
              <AddProductForm onAdd={handleAdd} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
