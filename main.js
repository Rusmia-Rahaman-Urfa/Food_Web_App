
let cuisine = "";
let container = document.querySelector(".container");
let input = document.querySelector("input[type='text']"); // Selects the text input
let button = document.querySelector("button");            // Selects the button


async function getFoodByCuisine() {

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${cuisine}`
  );

  // Check if the fetch is successful
  if (!response.ok) {
    console.error("Fetch error:", response.status);
    container.innerHTML = "<h2>Error fetching data. Please try again.</h2>";
    return;
  }

  let obj = await response.json();
  let foods = obj.meals;

  // clear old results
  container.innerHTML = "";

  if (!foods) { // if food is null
    container.innerHTML = `<h2>No recipes found for "${cuisine}". Please check the spelling or try another cuisine.</h2>`;
    return; // Exit if no foods are found
  }

  for (let food of foods) {
    let div = document.createElement("div");
    let h2 = document.createElement("h2");
    let img = document.createElement("img");

    // Add style
    div.className = "card bg-sky-200 shadow-sm p-4 m-2 rounded-lg";
    img.className = "image w-full h-auto rounded-md mb-2";
    h2.className = "title text-lg font-semibold text-gray-800";

    if (food.strMealThumb) {
      img.src = food.strMealThumb;
      img.alt = food.strMeal; 
    }
    if (food.strMeal) {
      h2.textContent = food.strMeal;
    }

    div.appendChild(img);
    div.appendChild(h2);
    container.appendChild(div);
  }
}

// --- Event Listeners ---

button.addEventListener("click", () => {
  cuisine = input.value.trim();
  if (cuisine) {
    getFoodByCuisine();
  }
});

document.addEventListener("keypress", (e) => {
  // Update the cuisine variable inside the listener to get the most current input value
  if (e.key === "Enter") {
    cuisine = input.value.trim(); // Get the value immediately before calling the function
    if (cuisine) {
      getFoodByCuisine();
    }
  }
});