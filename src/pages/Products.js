import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [searchType, setSearchType] =
    useState("title");

  const [showModal, setShowModal] =
    useState(false);

  const [editId, setEditId] =
    useState(null);

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    image: ""
  });
const isAdmin =
    localStorage.getItem(
      "isAdmin"
    ) === "true";

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios
      .get(
        "https://fakestoreapi.com/products"
      )
      .then((res) =>
        setProducts(res.data)
      );
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });
  };

  // OPEN ADD FORM
  const openAddModal = () => {
    setEditId(null);

    setForm({
      title: "",
      price: "",
      category: "",
      image: ""
    });

    setShowModal(true);
  };

  // ADD PRODUCT
  const addProduct = () => {
    axios
      .post(
        "https://fakestoreapi.com/products",
        form
      )
      .then((res) => {
        setProducts([
          ...products,
          res.data
        ]);

        setShowModal(false);

        alert(
          "Product Added"
        );
      });
  };

  // DELETE
  const deleteProduct = (id) => {
    axios
      .delete(
        `https://fakestoreapi.com/products/${id}`
      )
      .then(() => {
        setProducts(
          products.filter(
            (item) =>
              item.id !== id
          )
        );
      });
  };

  // OPEN EDIT
  const editProduct = (item) => {
    setEditId(item.id);

    setForm({
      title: item.title,
      price: item.price,
      category: item.category,
      image: item.image
    });

    setShowModal(true);
  };

  // UPDATE
  const updateProduct = () => {
    axios
      .put(
        `https://fakestoreapi.com/products/${editId}`,
        form
      )
      .then((res) => {
        const updated =
          products.map((item) =>
            item.id === editId
              ? {
                  ...item,
                  ...res.data
                }
              : item
          );

        setProducts(updated);

        setShowModal(false);

        alert(
          "Updated Successfully"
        );
      });
  };

  // SEARCH FILTER
  const filtered =
    products.filter((item) => {
      if (
        searchType ===
        "title"
      ) {
        return item.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );
      }

      return item.category
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );
    });

  return (
    <div className="container">

      {/* TOP SECTION */}
      <div className="top-bar">
        <h1>Products</h1>

        {isAdmin && (
  <button
    className="add-btn"
    onClick={openAddModal}
  >
    + Add Product
  </button>
)}
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <select
          value={searchType}
          onChange={(e) =>
            setSearchType(
              e.target.value
            )
          }
          className="search-select"
        >
          <option value="title">
            Search by Title
          </option>

          <option value="category">
            Search by Category
          </option>
        </select>

        <input
          type="text"
          placeholder={`Search by ${searchType}`}
          className="search"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />
      </div>

      {/* PRODUCTS */}
      <div className="grid">
        {filtered.map(
          (item) => (
            <div
              className="card"
              key={item.id}
            >
              <img
                src={item.image}
                alt={
                  item.title
                }
              />

              <h3>
                {item.title}
              </h3>

              <p>
                ${item.price}
              </p>
<div className="btn-group">

  <Link
    to={`/product/${item.id}`}
  >
    <button>
      View
    </button>
  </Link>

  <button
  onClick={() => {
    const cart =
      JSON.parse(
        localStorage.getItem(
          "cart"
        )
      ) || [];

    const alreadyExists =
      cart.find(
        (p) =>
          p.id === item.id
      );

    if (
      alreadyExists
    ) {
      alert(
        "Already in Cart"
      );
      return;
    }

    cart.push(item);

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert(
      "Added to Cart"
    );
  }}
>
  Add to Cart
</button>

  {isAdmin && (
    <>
      <button
        onClick={() =>
          editProduct(item)
        }
      >
        Edit
      </button>

      <button
        onClick={() =>
          deleteProduct(
            item.id
          )
        }
      >
        Delete
      </button>
    </>
  )}

</div>
            </div>
          )
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">

            <button
              className="close-btn"
              onClick={() =>
                setShowModal(
                  false
                )
              }
            >
              X
            </button>

            <h2>
              {editId
                ? "Edit Product"
                : "Add Product"}
            </h2>

            <input
              type="text"
              placeholder="Title"
              name="title"
              value={
                form.title
              }
              onChange={
                handleChange
              }
            />

            <input
              type="number"
              placeholder="Price"
              name="price"
              value={
                form.price
              }
              onChange={
                handleChange
              }
            />

            <input
              type="text"
              placeholder="Category"
              name="category"
              value={
                form.category
              }
              onChange={
                handleChange
              }
            />

            <input
              type="text"
              placeholder="Image URL"
              name="image"
              value={
                form.image
              }
              onChange={
                handleChange
              }
            />

            {editId ? (
              <button
                onClick={
                  updateProduct
                }
              >
                Update Product
              </button>
            ) : (
              <button
                onClick={
                  addProduct
                }
              >
                Add Product
              </button>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

export default Products;