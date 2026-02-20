const ProductCard = ({ products }) => {
  return (
    <>
      {products.map((product) => {
        return (
          <div
            key={product.productId}
            className="flex flex-col border w-48 bg-amber-100 p-4"
          >
            <p className="font-bold text-blue-500">{product.title}</p>
            <span className="text-green-500 font-bold">{product.price}</span>
            <p
              className={
                product.onSale
                  ? "bg-green-400 font-bold text-white"
                  : "bg-red-400"
              }
            >
              {product.onSale ? "On SALE!" : "Out of stock"}
            </p>
          </div>
        );
      })}
    </>
  );
};

export default ProductCard;
