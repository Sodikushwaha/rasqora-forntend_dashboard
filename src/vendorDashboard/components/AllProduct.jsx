
import { useEffect, useState } from "react";
import { API_URL } from "../Data/ApiPath";

const AllProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingProductId, setEditingProductId] = useState("");
  const [editForm, setEditForm] = useState(null);
  const [editImage, setEditImage] = useState(null);
  const [editError, setEditError] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  // Fetch products using firmId
  const productsHandler = async () => {
    const firmId = localStorage.getItem("firmId");

    if (!firmId) {
      throw new Error(
        "Firm ID not found. Please login again and check your firm."
      );
    }

    const response = await fetch(
      `${API_URL}/products/get-products/${encodeURIComponent(firmId)}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `API request failed: ${response.status}`);
    }

    return Array.isArray(data)
      ? data
      : Array.isArray(data.products)
      ? data.products
      : [];
  };

  // Load products when component mounts
  useEffect(() => {
    let isActive = true;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await productsHandler();

        if (isActive) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);

        if (isActive) {
          setError(error.message || "Failed to load products");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      isActive = false;
    };
  }, []);

  // Delete product
  const deleteProductHandler = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/products/delete-product/${encodeURIComponent(productId)}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete product");
      }

      setProducts((prevProducts) =>
        prevProducts.filter((item) => item._id !== productId)
      );

      alert("Product deleted successfully!");
    } catch (error) {
      console.error("Delete product error:", error);
      alert(error.message || "Unable to delete product");
    }
  };

  const startEditingProduct = (product) => {
    setEditingProductId(product._id);
    setEditForm({
      productName: product.productName || "",
      price: product.price || "",
      category: Array.isArray(product.category)
        ? product.category
        : product.category
          ? [product.category]
          : [],
      bestSeller:
        product.bestSeller === true || product.bestSeller === "yes"
          ? "true"
          : "false",
      description: product.description || "",
    });
    setEditImage(null);
    setEditError("");
  };

  const cancelEditingProduct = () => {
    setEditingProductId("");
    setEditForm(null);
    setEditImage(null);
    setEditError("");
  };

  const handleEditFieldChange = (event) => {
    const { name, value } = event.target;
    setEditForm((current) => ({ ...current, [name]: value }));
  };

  const handleEditCategoryChange = (event) => {
    const { checked, value } = event.target;
    setEditForm((current) => ({
      ...current,
      category: checked
        ? [...current.category, value]
        : current.category.filter((item) => item !== value),
    }));
  };

  const handleEditSubmit = async (event) => {
    event.preventDefault();
    setEditError("");
    setSavingEdit(true);

    try {
      const loginToken = localStorage.getItem("loginToken");
      if (!loginToken) {
        throw new Error("Please login again to edit products.");
      }

      const formData = new FormData();
      formData.append("productName", editForm.productName);
      formData.append("price", editForm.price);
      formData.append("bestSeller", editForm.bestSeller);
      formData.append("description", editForm.description);
      editForm.category.forEach((value) => formData.append("category", value));
      if (editImage) {
        formData.append("image", editImage);
      }

      const response = await fetch(
        `${API_URL}/products/update-product/${encodeURIComponent(editingProductId)}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${loginToken}` },
          body: formData,
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Failed to update product");
      }

      setProducts((current) =>
        current.map((product) =>
          product._id === editingProductId ? data.product : product
        )
      );
      cancelEditingProduct();
      alert(data.message || "Product updated successfully!");
    } catch (updateError) {
      setEditError(updateError.message || "Failed to update product");
    } finally {
      setSavingEdit(false);
    }
  };

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return (
      <div>
        <h2>All Products</h2>
        <p>{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="allProductsSection">
      <header className="productsHeader">
        <div>
          <h2>All Products</h2>
          <p>Manage your restaurant menu</p>
        </div>
        <span className="productCount">
          {products.length} {products.length === 1 ? "product" : "products"}
        </span>
      </header>

      {editForm && (
        <div className="productEditOverlay">
          <form
            className="productEditModal"
            onSubmit={handleEditSubmit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-product-title"
          >
          <div className="productEditHeader">
            <div>
              <span className="productEditEyebrow">MENU MANAGEMENT</span>
              <h3 id="edit-product-title">Edit Product</h3>
            </div>
            <button
              className="productModalClose"
              type="button"
              aria-label="Close edit form"
              onClick={cancelEditingProduct}
              disabled={savingEdit}
            >
              &times;
            </button>
          </div>

          <label htmlFor="edit-product-name">Product Name</label>
          <input
            id="edit-product-name"
            name="productName"
            type="text"
            value={editForm.productName}
            onChange={handleEditFieldChange}
            required
          />

          <label htmlFor="edit-product-price">Price</label>
          <input
            id="edit-product-price"
            name="price"
            type="number"
            min="0"
            value={editForm.price}
            onChange={handleEditFieldChange}
            required
          />

          <div className="checkInp">
            <label>Category</label>
            <div className="inputsContainer">
              {["veg", "non-veg"].map((category) => (
                <div className="checkboxContainer" key={category}>
                  <label htmlFor={`edit-category-${category}`}>{category}</label>
                  <input
                    id={`edit-category-${category}`}
                    type="checkbox"
                    value={category}
                    checked={editForm.category.includes(category)}
                    onChange={handleEditCategoryChange}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="checkInp">
            <label>Best Seller</label>
            <div className="inputsContainer">
              {[
                { label: "Yes", value: "true" },
                { label: "No", value: "false" },
              ].map((option) => (
                <div className="checkboxContainer" key={option.value}>
                  <label htmlFor={`edit-best-seller-${option.value}`}>
                    {option.label}
                  </label>
                  <input
                    id={`edit-best-seller-${option.value}`}
                    type="radio"
                    name="bestSeller"
                    value={option.value}
                    checked={editForm.bestSeller === option.value}
                    onChange={handleEditFieldChange}
                  />
                </div>
              ))}
            </div>
          </div>

          <label htmlFor="edit-product-description">Description</label>
          <input
            id="edit-product-description"
            name="description"
            type="text"
            value={editForm.description}
            onChange={handleEditFieldChange}
            required
          />

          <label htmlFor="edit-product-image">Replace image (optional)</label>
          <input
            id="edit-product-image"
            type="file"
            accept="image/*"
            onChange={(event) => setEditImage(event.target.files?.[0] || null)}
          />

          {editError && <p className="profileMessage profileError" role="alert">{editError}</p>}

          <div className="btnSubmit">
            <button className="productSaveButton" type="submit" disabled={savingEdit}>
              {savingEdit ? "Saving..." : "Save changes"}
            </button>
            <button className="productCancelButton" type="button" onClick={cancelEditingProduct} disabled={savingEdit}>
              Cancel
            </button>
          </div>
          </form>
        </div>
      )}

      {products.length === 0 ? (
        <p className="product-empty">No products added yet.</p>
      ) : (
        <div className="productTableWrap">
          <table className="product">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Image</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item) => (
                <tr key={item._id}>
                  <td>{item.productName}</td>
                  <td>{item.price}</td>

                  <td>
                    {item.image && (
                      <img
                        src={
                          item.image.startsWith("http")
                            ? item.image
                            : `${API_URL}/uploads/${item.image.replace(/^\/?(?:uploads\/)?/, "")}`
                        }
                        alt={item.productName || "Product"}
                      />
                    )}
                  </td>

                  <td>{item.description}</td>

                  <td className="productActions">
                    <button
                      className="productEditAction"
                      type="button"
                      onClick={() => startEditingProduct(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="productDeleteAction"
                      type="button"
                      onClick={() => deleteProductHandler(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AllProduct;
