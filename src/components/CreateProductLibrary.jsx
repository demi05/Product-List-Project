import { useForm } from "react-hook-form";
import { createProduct } from "../services/api";
import "./css/CreateProductManual.css";

const CreateProductLibrary = ({ onSuccess }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        price: parseFloat(data.price),
        quantity: parseInt(data.quantity, 10),
      };

      const result = await createProduct(payload);
      console.log("Library Success:", result);
      alert("Product Created (Library Version)!");

      reset();

      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit.");
    }
  };

  return (
    <div className="form-container">
      <h2>Create Product (Library: React Hook Form)</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label>Name</label>
          <input {...register("name", { required: "Name is required" })} />
          {errors.name && (
            <span className="error-text">{errors.name.message}</span>
          )}
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            step="0.01"
            {...register("price", {
              required: "Price is required",
              min: { value: 1, message: "Price must be at least 1" },
            })}
          />
          {errors.price && (
            <span className="error-text">{errors.price.message}</span>
          )}
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            {...register("category", { required: "Category is required" })}
          >
            <option value="">Select Category</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="books">Books</option>
            <option value="home">Home</option>
          </select>
          {errors.category && (
            <span className="error-text">{errors.category.message}</span>
          )}
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            {...register("quantity", {
              required: "Quantity is required",
              min: { value: 0, message: "Cannot be negative" },
            })}
          />
          {errors.quantity && (
            <span className="error-text">{errors.quantity.message}</span>
          )}
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input
            type="text"
            placeholder="https://..."
            {...register("images", { required: "Image URL is required" })}
          />
          {errors.images && (
            <span className="error-text">{errors.images.message}</span>
          )}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            rows="4"
            {...register("description", {
              required: "Description is required",
            })}
          />
          {errors.description && (
            <span className="error-text">{errors.description.message}</span>
          )}
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Create Product"}
        </button>
      </form>
    </div>
  );
};

export default CreateProductLibrary;
