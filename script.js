const categoryFilter = document.querySelector("#category-filter");
const productRows = document.querySelectorAll("#product-table tbody tr");

categoryFilter.addEventListener("change", () => {
  productRows.forEach((row) => {
    const matches =
      categoryFilter.value === "all" ||
      row.dataset.category === categoryFilter.value;
    row.hidden = !matches;
  });
});

const estimator = document.querySelector("#price-estimator");
const estimateResult = document.querySelector("#estimate-result");

estimator.addEventListener("submit", (event) => {
  event.preventDefault();

  const unitPrice = Number(document.querySelector("#product-choice").value);
  const quantityInput = document.querySelector("#quantity");
  const quantity = Number(quantityInput.value);

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    estimateResult.textContent =
      "Please enter a whole quantity from 1 to 20.";
    quantityInput.focus();
    return;
  }

  const total = unitPrice * quantity;
  estimateResult.textContent =
    `Estimated fictional total: $${total.toFixed(2)}`;
});
