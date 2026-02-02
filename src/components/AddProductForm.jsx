import React from "react";
// import { useDispatch } from "react-redux";
// import { addProduct } from "../redux/proucts/actions";
// import { data } from "autoprefixer";

export default function AddProductForm({ onAdd }) {
  //   const dispatch = useDispatch();
  const [form, setForm] = React.useState({
    name: "",
    category: "",
    imageUrl: "",
    price: "",
    qty: "",
  });

  const input =
    "mt-2 w-full rounded-md bg-slate-200/95 px-3 py-2 text-sm text-slate-900 " +
    "placeholder:text-slate-500 outline-none ring-1 ring-black/10 " +
    "focus:ring-2 focus:ring-indigo-500";

  const label = "text-xs font-semibold text-slate-500";

  function setField(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function onSubmit(data, e) {
    // dispatch(addProduct(data));
    e.preventDefault();

    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      image: form.imageUrl.trim(),
      price: Number(form.price || 0),
      available: Number(form.qty || 0),
      desc: "New product added from admin form",
    };

    onAdd?.(payload);

    // reset
    setForm({ name: "", category: "", imageUrl: "", price: "", qty: "" });
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-black/5">
      <h3 className="text-center text-lg font-semibold text-slate-600">
        Add New Product
      </h3>

      <form className="mt-5 space-y-4" onSubmit={onSubmit}>
        <div>
          <div className={label}>Product Name</div>
          <input
            className={input}
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
          />
        </div>

        <div>
          <div className={label}>Category</div>
          <input
            className={input}
            value={form.category}
            onChange={(e) => setField("category", e.target.value)}
            placeholder="Select a category"
          />
        </div>

        <div>
          <div className={label}>Image Url</div>
          <input
            className={input}
            value={form.imageUrl}
            onChange={(e) => setField("imageUrl", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className={label}>Price</div>
            <input
              className={input}
              value={form.price}
              onChange={(e) => setField("price", e.target.value)}
              inputMode="numeric"
            />
          </div>
          <div>
            <div className={label}>Quantity</div>
            <input
              className={input}
              value={form.qty}
              onChange={(e) => setField("qty", e.target.value)}
              inputMode="numeric"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-md bg-indigo-500 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-400 active:scale-[0.99]"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
