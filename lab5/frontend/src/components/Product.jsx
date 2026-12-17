
const Product = ({
    title,
    thumbnail,
    price,
    rating,
    description,
    stock
}) => {
    return (
        <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* Product Image */}
            <div className="relative overflow-hidden bg-slate-100">
                <img
                    src={thumbnail}
                    alt={title}
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                    stock > 0
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}>
                    {stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
            </div>

            {/* Product Details */}
            <div className="p-5">

                <h2 className="line-clamp-1 text-lg font-bold text-slate-900">
                    {title}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                    {description}
                </p>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-medium text-slate-700">
                        {rating}
                    </span>
                </div>

                {/* Price */}
                <div className="mt-4 flex items-center justify-between">
                    <p className="text-xl font-bold text-blue-700">
                        ₹{price}
                    </p>

                    <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95">
                        Add to Cart
                    </button>
                </div>

            </div>
        </article>
    );
};

export default Product;
