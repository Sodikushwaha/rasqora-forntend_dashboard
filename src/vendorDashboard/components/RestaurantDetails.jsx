import { useEffect, useState } from "react";
import { API_URL } from "../Data/ApiPath";

const categories = [
  { label: "Vegetarian", value: "veg" },
  { label: "Non-vegetarian", value: "non-veg" },
];

const regions = [
  { label: "South Indian", value: "south-india" },
  { label: "North Indian", value: "north-india" },
  { label: "Chinese", value: "chinese" },
  { label: "Bakery", value: "bakery" },
];

const emptyForm = {
  firmName: "",
  area: "",
  category: [],
  region: [],
  offer: "",
};

const RestaurantDetails = ({ onRestaurantDeleted, onAddFirm }) => {
  const [firm, setFirm] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    const loadFirm = async () => {
      try {
        const token = localStorage.getItem("loginToken");
        if (!token) {
          throw new Error("Please login again to view your restaurant.");
        }

        const response = await fetch(`${API_URL}/firms/my-firm`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();

        if (response.status === 404) {
          if (active) {
            setFirm(null);
          }
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Failed to load restaurant details");
        }

        if (active) {
          const loadedFirm = data.firm;
          setFirm(loadedFirm);
          setForm({
            firmName: loadedFirm.firmName || "",
            area: loadedFirm.area || "",
            category: Array.isArray(loadedFirm.category)
              ? loadedFirm.category
              : [],
            region: Array.isArray(loadedFirm.region) ? loadedFirm.region : [],
            offer: loadedFirm.offer || "",
          });
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || "Failed to load restaurant details");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadFirm();
    return () => {
      active = false;
    };
  }, []);

  const beginEditing = () => {
    setError("");
    setMessage("");
    setImage(null);
    setEditing(true);
  };

  const handleCheckboxChange = (event, field) => {
    const { checked, value } = event.target;
    setForm((current) => ({
      ...current,
      [field]: checked
        ? [...current[field], value]
        : current[field].filter((item) => item !== value),
    }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      const token = localStorage.getItem("loginToken");
      if (!token) {
        throw new Error("Please login again to update your restaurant.");
      }

      const formData = new FormData();
      formData.append("firmName", form.firmName);
      formData.append("area", form.area);
      formData.append("offer", form.offer);
      form.category.forEach((value) => formData.append("category", value));
      form.region.forEach((value) => formData.append("region", value));
      if (image) {
        formData.append("image", image);
      }

      const response = await fetch(`${API_URL}/firms/my-firm`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update restaurant details");
      }

      setFirm(data.firm);
      setForm({
        firmName: data.firm.firmName || "",
        area: data.firm.area || "",
        category: data.firm.category || [],
        region: data.firm.region || [],
        offer: data.firm.offer || "",
      });
      localStorage.setItem("firmId", String(data.firm._id));
      localStorage.setItem("firmName", data.firm.firmName);
      setImage(null);
      setEditing(false);
      setMessage(data.message || "Restaurant details updated successfully");
    } catch (saveError) {
      setError(saveError.message || "Failed to update restaurant details");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Delete your restaurant? This will also permanently delete all of its products."
    );
    if (!confirmed) return;

    setError("");
    setMessage("");
    setDeleting(true);

    try {
      const token = localStorage.getItem("loginToken");
      const response = await fetch(
        `${API_URL}/firms/delete-firm/${encodeURIComponent(firm._id)}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete restaurant");
      }

      localStorage.removeItem("firmId");
      localStorage.removeItem("firmName");
      onRestaurantDeleted();
    } catch (deleteError) {
      setError(deleteError.message || "Failed to delete restaurant");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <p className="profileStatus">Loading restaurant details...</p>;
  }

  return (
    <section className="restaurantDetailsSection">
      <header className="restaurantDetailsHeader">
        <div>
          <span className="restaurantEyebrow">YOUR BUSINESS</span>
          <h2>Restaurant Details</h2>
          <p>View and manage your restaurant information.</p>
        </div>
        {firm && !editing && (
          <div className="restaurantHeaderActions">
            <button type="button" className="restaurantEditButton" onClick={beginEditing}>
              Edit details
            </button>
            <button
              type="button"
              className="restaurantDeleteButton"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete restaurant"}
            </button>
          </div>
        )}
      </header>

      {error && <p className="profileMessage profileError" role="alert">{error}</p>}
      {message && <p className="profileMessage profileSuccess" role="status">{message}</p>}

      {!firm ? (
        <div className="restaurantEmptyState">
          <h3>No restaurant added yet</h3>
          <p>Add your restaurant first to manage its details here.</p>
          <button type="button" onClick={onAddFirm}>Add restaurant</button>
        </div>
      ) : editing ? (
        <form className="restaurantEditForm" onSubmit={handleSave}>
          <div className="restaurantFormGrid">
            <div className="restaurantField">
              <label htmlFor="restaurant-name">Restaurant name</label>
              <input
                id="restaurant-name"
                value={form.firmName}
                onChange={(event) =>
                  setForm((current) => ({ ...current, firmName: event.target.value }))
                }
                required
              />
            </div>
            <div className="restaurantField">
              <label htmlFor="restaurant-area">Area / location</label>
              <input
                id="restaurant-area"
                value={form.area}
                onChange={(event) =>
                  setForm((current) => ({ ...current, area: event.target.value }))
                }
                required
              />
            </div>
            <div className="restaurantField restaurantFieldWide">
              <label htmlFor="restaurant-offer">Offer</label>
              <input
                id="restaurant-offer"
                value={form.offer}
                onChange={(event) =>
                  setForm((current) => ({ ...current, offer: event.target.value }))
                }
                placeholder="e.g. 20% off"
              />
            </div>
          </div>

          <fieldset className="restaurantChoiceGroup">
            <legend>Food category</legend>
            <div className="restaurantChoices">
              {categories.map((item) => (
                <label key={item.value}>
                  <input
                    type="checkbox"
                    value={item.value}
                    checked={form.category.includes(item.value)}
                    onChange={(event) => handleCheckboxChange(event, "category")}
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="restaurantChoiceGroup">
            <legend>Cuisine / region</legend>
            <div className="restaurantChoices">
              {regions.map((item) => (
                <label key={item.value}>
                  <input
                    type="checkbox"
                    value={item.value}
                    checked={form.region.includes(item.value)}
                    onChange={(event) => handleCheckboxChange(event, "region")}
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="restaurantField">
            <label htmlFor="restaurant-image">Replace restaurant image (optional)</label>
            <input
              id="restaurant-image"
              type="file"
              accept="image/*"
              onChange={(event) => setImage(event.target.files?.[0] || null)}
            />
          </div>

          {error && <p className="profileMessage profileError" role="alert">{error}</p>}

          <div className="restaurantFormActions">
            <button type="submit" className="restaurantEditButton" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </button>
            <button
              type="button"
              className="restaurantCancelButton"
              onClick={() => {
                setEditing(false);
                setError("");
                setForm({
                  firmName: firm.firmName || "",
                  area: firm.area || "",
                  category: firm.category || [],
                  region: firm.region || [],
                  offer: firm.offer || "",
                });
                setImage(null);
              }}
              disabled={saving}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <article className="restaurantInfoCard">
          {firm.image && (
            <img
              className="restaurantCoverImage"
              src={
                firm.image.startsWith("http")
                  ? firm.image
                  : `${API_URL}/uploads/${firm.image.replace(/^\/?(?:uploads\/)?/, "")}`
              }
              alt={`${firm.firmName} restaurant`}
            />
          )}
          <div className="restaurantInfoContent">
            <div className="restaurantNameRow">
              <div>
                <span className="restaurantEyebrow">RESTAURANT</span>
                <h3>{firm.firmName}</h3>
              </div>
              {firm.offer && <span className="restaurantOffer">{firm.offer}</span>}
            </div>
            <p className="restaurantLocation">{firm.area}</p>
            <div className="restaurantTags">
              {(firm.category || []).map((item) => (
                <span key={item}>{item === "veg" ? "Vegetarian" : "Non-vegetarian"}</span>
              ))}
              {(firm.region || []).map((item) => (
                <span key={item}>{regions.find((region) => region.value === item)?.label || item}</span>
              ))}
            </div>
            <p className="restaurantProductCount">
              {firm.products?.length || 0} menu{" "}
              {(firm.products?.length || 0) === 1 ? "product" : "products"}
            </p>
          </div>
        </article>
      )}
    </section>
  );
};

export default RestaurantDetails;
