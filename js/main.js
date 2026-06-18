// Add Product Form Inputs
const productTitle = document.querySelector("#product-title");
const productPrice = document.querySelector("#product-price");
const productCategory = document.querySelector("#product-category");
const productStock = document.querySelector("#product-stock");
// Filters Inputs
const filterByTitle = document.querySelector("#search-title");
const filterByCategory = document.querySelector("#filter-category");
const sortBy = document.querySelector("#sort-by");
const formError = document.querySelector("#form-error");

// Error Message Elements
const titleError = document.querySelector("#title-error");
const priceError = document.querySelector("#price-error");
const categoryError = document.querySelector("#category-error");
const stockError = document.querySelector("#stock-error");

// Stats Elements
const totalNumberOfProducts = document.querySelector("#totalNumberOfProducts");
const totalInventoryValue = document.querySelector("#totalInventoryValue");
const mostExpensiveProduct = document.querySelector("#mostExpensiveProduct");
// Buttons
const addProductBtn = document.querySelector("#add-product-btn");
const updateProductBtn = document.querySelector("#update-product-btn");
const cancelProductBtn = document.querySelector("#cancel-product-btn");

let products;

if (localStorage.getItem("savedProducts") !== null) {
  products = JSON.parse(localStorage.getItem("savedProducts"));
  displayProducts(products);
  updateStats();
}else {
  products = [];
}

function setLocalStorage() {
    localStorage.setItem("savedProducts",JSON.stringify(products));
}

function addProduct(title, price, category, stock) {
  const currentDate = new Date().toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const product = {
    title: title,
    price: Number(price),
    category: category,
    stock: Number(stock),
    createdAt: currentDate,
  };
  products.push(product);
  setLocalStorage();
}

function displayProducts(list = products) {
  let productList = "";
  if (!list.length) {
    productList = "<tr><td colspan='7' class='text-center text-muted'>No products found.</td></tr>";
  }else {
    for (let i = 0, len = list.length; i < len; i++) {
      productList += `
      <tr>
          <td class="font-medium">${i + 1}</td>
          <td class="font-medium">${list[i].title}</td>
          <td class="text-green font-semibold">$${list[i].price}</td>
          <td><span class="badge badge-category">${list[i].category}</span></td>
          <td>${list[i].stock}</td>
          <td class="text-muted">${list[i].createdAt}</td>
          <td>
              <div class="actions-wrapper">
                  <button type="button" class="btn-action btn-action--edit" onclick="getValuesToUpdate(${i})">Edit</button>
                  <button type="button" class="btn-action btn-action--delete" onclick="handleDeleteProduct(${i})">Delete</button>
              </div>
          </td>
      </tr>
      `;
    }
  }
  document.querySelector("#product-list").innerHTML = productList;
}

function handleAddProduct(e) {
  e.preventDefault();
  
  if (!isFormValid()) return;

  
  const title = productTitle.value;
  const price = productPrice.value;
  const category = productCategory.value;
  const stock = productStock.value;
  addProduct(title, price, category, stock);
  displayProducts();
  clearInputs();
  updateStats();
}

function clearInputs() {
  productTitle.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productStock.value = "";
  
  // Clear validation states
  productTitle.classList.remove("is-invalid", "is-valid");
  productPrice.classList.remove("is-invalid", "is-valid");
  productCategory.classList.remove("is-invalid", "is-valid");
  productStock.classList.remove("is-invalid", "is-valid");
  
  titleError.textContent = "";
  titleError.classList.remove("show");
  priceError.textContent = "";
  priceError.classList.remove("show");
  categoryError.textContent = "";
  categoryError.classList.remove("show");
  stockError.textContent = "";
  stockError.classList.remove("show");
  
  // Disable buttons when inputs are cleared
  addProductBtn.disabled = true;
  updateProductBtn.disabled = true;
}

function handleDeleteProduct(index) {
  products.splice(index, 1);
  setLocalStorage();
  displayProducts();
  updateStats();
}

let updatedRow = null;

function getValuesToUpdate(index) {
  updatedRow = index;
  addProductBtn.classList.add("hidden");
  updateProductBtn.classList.remove("update-hidden");
  cancelProductBtn.classList.remove("cancel-hidden");
  updateFormValues(products[index]);
  
  // Validate and update button state in update mode
  updateButtonState();
}

function updateFormValues(product) {
  productTitle.value = product.title;
  productPrice.value = product.price;
  productCategory.value = product.category;
  productStock.value = product.stock;
}

function updateProduct() {
  if (!isFormValid()) return;
  
  const product = {
    title: productTitle.value,
    price: Number(productPrice.value),
    category: productCategory.value,
    stock: Number(productStock.value),
    createdAt: products[updatedRow].createdAt,
  };
  products[updatedRow] = product;
  setLocalStorage();
  displayProducts(products);
  addProductBtn.classList.remove("hidden");
  updateProductBtn.classList.add("update-hidden");
  cancelProductBtn.classList.add("cancel-hidden");
  updateFormValues(product);
  updateStats();
}

function handleCancel(e) {
  e.preventDefault();
  addProductBtn.classList.remove("hidden");
  updateProductBtn.classList.add("update-hidden");
  cancelProductBtn.classList.add("cancel-hidden");
  clearInputs();
  updatedRow = null;
  updateButtonState();
}

function applyFilters() {
  let filteredProducts = [...products];

  const searchTitle = filterByTitle.value.toLowerCase().trim();
  if (searchTitle) {
    filteredProducts = filteredProducts.filter((product) =>
      product.title.toLowerCase().includes(searchTitle),
    );
  }

  const selectedCategory = filterByCategory.value;
  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory,
    );
  }

  const sortValue = sortBy.value;
  if (sortValue === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  displayProducts(filteredProducts);
}

function updateStats() {
  // Total Products
  totalNumberOfProducts.textContent = products.length;

  // Total Inventory Value (price * stock)
  const totalValue = products.reduce(
    (sum, product) => sum + Number(product.price) * Number(product.stock),
    0,
  );
  totalInventoryValue.textContent = `$${totalValue}`;

  // Most Expensive Product
  if (!products.length) {
    mostExpensiveProduct.textContent = "-";
    return;
  }

  const mostExpensive = products.reduce((max, product) => {
    return Number(product.price) > Number(max.price) ? product : max;
  });

  mostExpensiveProduct.textContent = `${mostExpensive.title} ($${Number(mostExpensive.price)})`;
}

// ============= REAL-TIME VALIDATION =============

// Validation functions
function validateTitle() {
  const title = productTitle.value.trim();
  let isValid = true;
  let errorMessage = "";

  if (title === "") {
    isValid = false;
    errorMessage = "Title is required";
  } else if (title.length < 3) {
    isValid = false;
    errorMessage = "Title must be at least 3 characters";
  } else if (title.length > 50) {
    isValid = false;
    errorMessage = "Title must not exceed 50 characters";
  }

  displayValidationMessage(productTitle, titleError, isValid, errorMessage);
  return isValid;
}

function validatePrice() {
  const price = productPrice.value;
  let isValid = true;
  let errorMessage = "";

  if (price === "" || price === null) {
    isValid = false;
    errorMessage = "Price is required";
  } else if (isNaN(price) || Number(price) <= 0) {
    isValid = false;
    errorMessage = "Price must be a positive number";
  } else if (Number(price) > 999999.99) {
    isValid = false;
    errorMessage = "Price is too high";
  }

  displayValidationMessage(productPrice, priceError, isValid, errorMessage);
  return isValid;
}

function validateCategory() {
  const category = productCategory.value;
  let isValid = true;
  let errorMessage = "";

  if (category === "" || category === null) {
    isValid = false;
    errorMessage = "Please select a category";
  }

  displayValidationMessage(productCategory, categoryError, isValid, errorMessage);
  return isValid;
}

function validateStock() {
  const stock = productStock.value;
  let isValid = true;
  let errorMessage = "";

  if (stock === "" || stock === null) {
    isValid = false;
    errorMessage = "Stock is required";
  } else if (isNaN(stock) || Number(stock) < 0) {
    isValid = false;
    errorMessage = "Stock must be a non-negative number";
  } else if (Number(stock) > 999999) {
    isValid = false;
    errorMessage = "Stock quantity is too high";
  } else if (!Number.isInteger(Number(stock))) {
    isValid = false;
    errorMessage = "Stock must be a whole number";
  }

  displayValidationMessage(productStock, stockError, isValid, errorMessage);
  return isValid;
}

function displayValidationMessage(inputElement, errorElement, isValid, errorMessage) {
  if (isValid) {
    inputElement.classList.remove("is-invalid");
    inputElement.classList.add("is-valid");
    errorElement.textContent = "";
    errorElement.classList.remove("show");
  } else {
    inputElement.classList.remove("is-valid");
    inputElement.classList.add("is-invalid");
    errorElement.textContent = errorMessage;
    errorElement.classList.add("show");
  }
}

function isFormValid() {
  return validateTitle() && validatePrice() && validateCategory() && validateStock();
}

function updateButtonState() {
  const isValid = isFormValid();
  addProductBtn.disabled = !isValid;
  updateProductBtn.disabled = !isValid;
}

// Event listeners for real-time validation
productTitle.addEventListener("blur", validateTitle);
productTitle.addEventListener("input", validateTitle);

productPrice.addEventListener("blur", validatePrice);
productPrice.addEventListener("input", validatePrice);

productCategory.addEventListener("change", validateCategory);
productCategory.addEventListener("blur", validateCategory);

productStock.addEventListener("blur", validateStock);
productStock.addEventListener("input", validateStock);

// Validate on any input change to enable/disable buttons
productTitle.addEventListener("input", updateButtonState);
productPrice.addEventListener("input", updateButtonState);
productCategory.addEventListener("change", updateButtonState);
productStock.addEventListener("input", updateButtonState);


addProductBtn.addEventListener("click", handleAddProduct);
updateProductBtn.addEventListener("click", updateProduct);
cancelProductBtn.addEventListener("click", handleCancel);

filterByTitle.addEventListener("keyup", applyFilters);
filterByCategory.addEventListener("change", applyFilters);
sortBy.addEventListener("change", applyFilters);
