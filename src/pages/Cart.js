function Cart() {
  const cart =
    JSON.parse(
      localStorage.getItem("cart")
    ) || [];

  const removeFromCart = (id) => {
    const updatedCart =
      cart.filter(
        (item) => item.id !== id
      );

    localStorage.setItem(
      "cart",
      JSON.stringify(
        updatedCart
      )
    );

    window.location.reload();
  };

  return (
    <div className="container">
      <h1>My Cart</h1>

      <div className="grid">
        {cart.length === 0 ? (
          <h2>
            Cart is Empty
          </h2>
        ) : (
          cart.map((item) => (
            <div
              className="card"
              key={item.id}
            >
              <img
                src={item.image}
                alt=""
              />

              <h3>
                {item.title}
              </h3>

              <p>
                ${item.price}
              </p>

              <button
                onClick={() =>
                  removeFromCart(
                    item.id
                  )
                }
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Cart;