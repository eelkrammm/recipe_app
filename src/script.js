const home = document.getElementById("home");
const categoryContainer = document.getElementById("category-container");
const leftCategorySlider = document.getElementById("left-category-slider");
const rightCategorySlider = document.getElementById("right-category-slider");
const categoryWrapper = document.getElementById("category-wrapper");

async function getCategoryData() {
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php",
    );
    if (!response.ok) {
      throw new Error("Something went wrong, please try again later.");
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (err) {
    console.log(err);
    alert("Something went wrong, please try again later.");
  }
}
leftCategorySlider.disabled = true;
rightCategorySlider.disabled = true;

async function renderCategoryData() {
  let data = await getCategoryData();
  data = data.categories;
  const categoryInnerHTMLArray = data.map(
    ({
      idCategory: id,
      strCategory: category,
      strCategoryThumb: thumbnail,
      strCategoryDescription: description,
    }) => {
      return `<div class="category" id="${id}">
        <img class="image-category" src="${thumbnail}" alt="${category}"/>
        <p class="category-title">${category}</p>
        </div>`;
    },
  );
  categoryWrapper.innerHTML = categoryInnerHTMLArray.join("");
  leftCategorySlider.disabled = false;
  rightCategorySlider.disabled = false;
  console.log(categoryInnerHTMLArray.join(""));
}

document.addEventListener("DOMContentLoaded", renderCategoryData);

let indexSliderCategory = 0;
function updateCategorySlider() {
  const itemWidth = 228;
  categoryWrapper.style.transform = `translateX(-${indexSliderCategory * itemWidth}px)`;
}

leftCategorySlider.addEventListener("click", () => {
  indexSliderCategory--;

  updateCategorySlider();
});

rightCategorySlider.addEventListener("click", () => {
  if (indexSliderCategory >= 11) {
    return;
  }
  indexSliderCategory++;
  updateCategorySlider();
});
