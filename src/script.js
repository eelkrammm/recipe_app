const home = document.getElementById("home");
const categoryContainer = document.getElementById("category-container");
const leftCategorySlider = document.getElementById("left-category-slider");
const rightCategorySlider = document.getElementById("right-category-slider");
const categoryWrapper = document.getElementById("category-wrapper");
const searchRecipe = document.getElementById("search");
const searchSection = document.getElementById("search-section");
const searchResultContainer = document.getElementById(
  "search-result-container",
);
const loadMoreSearchButton = document.getElementById("search-load-more");
const recipeResult = document.getElementById("recipe-result");
async function getCategoryData() {
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php",
    );
    if (!response.ok) {
      throw new Error("Something went wrong, please try again later.");
    }
    const data = await response.json();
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

async function getSearchData() {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchRecipe.value}`,
  );
  const data = await res.json();
  return data;
}

let visibleCount = 5;
async function renderSearchData() {
  let data = await getSearchData();
  data = await data.meals.slice(0, visibleCount);
  const searchResultContainerInnerHTMLArray = data.map((item) => {
    return `<div class="search-result" id="${item.idMeal}">
        <img class="image-search" src="${item.strMealThumb}" alt="${item.strMeal}"/>
        <div class="recipe-title-wrapper"><p class="recipe-title">${item.strMeal}</p>
        <p class="meal-area">${item.strArea}</p>
        <p class="category-result">${item.strCategory}</p>
        <button id=${item.idMeal} class="get-recipe"><a href="#recipe-result">Get Recipe</a></button>
        </div></div>
        `;
  });
  searchResultContainer.innerHTML = ` `;
  searchResultContainer.innerHTML =
    searchResultContainerInnerHTMLArray.join("");

  const getRecipeButton = document.querySelectorAll(".get-recipe");

  getRecipeButton.forEach((item) => {
    item.addEventListener("click", async function getRecipe() {
      const res = await getRecipeData(item.id);
      const data = res.meals[0];
      renderRecipeData(data);
      console.log(data);
    });
  });
}

async function getRecipeData(id) {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
    );
    const data = await res.json();
    return data;
  } catch (err) {
    console.log(err);
    alert("Something went wrong, please try again later.");
  }
}

async function renderRecipeData(data) {
  let ingredientsArray = [];
  for (let i = 1; i <= 19; i++) {
    if (data[`strIngredient${i}`] === "") {
      break;
    }
    ingredientsArray.push(`
      <div>
      <span>${data[`strIngredient${i}`]}</span>
      <span>${data[`strMeasure${i}`]}</span>
      </div>`);
  }
  const ingredients = ingredientsArray.join("");

  const innerHTML = `<div id=${data.idMeal} class="recipe-data">
<img src="${data.strMealThumb}" alt="strMeal" class="result-image" />
<p class="recipe-title" >${data.strMeal}</p>
<div class="ingredients-how-to-cook-wrapper">
<div class="ingredients-wrapper">
<p class="font-bold underline underline-offset-4">Ingredients</p>
${ingredients}</div>
<div class="how-to-cook-wrapper">
<p class="font-bold underline underline-offset-4">Instructions</p>
<p>${data.strInstructions}</p>
</div>
</div>

</div>`;
recipeResult.innerHTML = innerHTML;
}

document.addEventListener("DOMContentLoaded", renderSearchData);
searchRecipe.addEventListener("input", () => {
  visibleCount = 5;
  renderSearchData();
});
loadMoreSearchButton.addEventListener("click", () => {
  visibleCount += 5;
  renderSearchData();
});
