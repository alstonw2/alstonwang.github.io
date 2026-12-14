/**
 * Fantasy pickleball product name.
 *
 * ONE-LINE SWAP: change the string below when the name is decided.
 * Every nav label, the project page title, and the homepage mention
 * read this constant. Do not hardcode the name anywhere else.
 */
const PRODUCT_NAME = "[Product Name]";

const PLACEHOLDER = "[Product Name]";

document.querySelectorAll("[data-product-name]").forEach((el) => {
  if (el.tagName === "META") {
    const content = el.getAttribute("content") || "";
    el.setAttribute("content", content.replaceAll(PLACEHOLDER, PRODUCT_NAME));
    return;
  }
  if (el.tagName === "TITLE") {
    el.textContent = el.textContent.replaceAll(PLACEHOLDER, PRODUCT_NAME);
    return;
  }
  el.textContent = PRODUCT_NAME;
});

document.querySelectorAll("[data-show-if-placeholder]").forEach((el) => {
  el.hidden = PRODUCT_NAME !== PLACEHOLDER;
});
