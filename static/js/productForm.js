function validateProductForm(e) {
  const form = e.target;
  const errorBox = document.querySelector(".error-message");

  const showError = (msg) => {
    if (!errorBox) {
      alert(msg);
      return;
    }
    errorBox.textContent = msg;
    errorBox.classList.remove("show");
    void errorBox.offsetWidth;
    errorBox.classList.add("show");
  };

  const clearError = () => {
    if (!errorBox) return;
    errorBox.textContent = "";
    errorBox.classList.remove("show");
  };

  const clearFieldErrors = () => {
    form.querySelectorAll(".field-error").forEach(el => el.classList.remove("field-error"));
  };

  const markError = (el) => {
    if (el) el.classList.add("field-error");
  };

  e.preventDefault();
  clearError();
  clearFieldErrors();

  const imageUrl = (form.image_url?.value || "").trim();
  const name = (form.name?.value || "").trim();
  const priceRaw = (form.price?.value || "").trim();
  const description = (form.description?.value || "").trim();

  if (!imageUrl || !name || !priceRaw || !description) {
    showError("All fields are required.");
    if (!imageUrl) markError(form.image_url);
    if (!name) markError(form.name);
    if (!priceRaw) markError(form.price);
    if (!description) markError(form.description);
    return;
  }

  try {
    new URL(imageUrl);
  } catch {
    showError("Image URL must be a valid URL.");
    markError(form.image_url);
    return;
  }

  if (name.length < 2) {
    showError("Name must be at least 2 characters.");
    markError(form.name);
    return;
  }

  const price = Number(priceRaw);
  if (!Number.isFinite(price) || price <= 0) {
    showError("Price must be a number greater than 0.");
    markError(form.price);
    return;
  }

  if (description.length < 10) {
    showError("Description must be at least 10 characters.");
    markError(form.description);
    return;
  }

  form.submit();
}
