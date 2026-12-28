const recipes = [
  {
    name: "Masala Dosa",
    region: "Tamil Nadu / Karnataka",
    ingredients: ["Dosa batter", "Potato", "Onion", "Mustard seeds", "Turmeric", "Oil"],
    steps: ["Boil and mash the potatoes.", "Cook onion and spices in a pan.", "Mix in the potatoes.", "Spread dosa batter on a hot tawa.", "Add the potato filling, fold, and serve."]
  },
  {
    name: "Idli",
    region: "Tamil Nadu",
    ingredients: ["Idli batter", "Water", "Oil for greasing"],
    steps: ["Grease the idli moulds.", "Pour fermented idli batter into the moulds.", "Steam until the idlis are cooked.", "Serve with chutney or sambar."]
  },
  {
    name: "Ven Pongal",
    region: "Tamil Nadu",
    ingredients: ["Rice", "Moong dal", "Black pepper", "Cumin", "Ginger", "Ghee", "Cashews"],
    steps: ["Wash rice and moong dal.", "Cook both with water until soft.", "Heat ghee and fry pepper, cumin, ginger, and cashews.", "Mix the seasoning into the cooked rice and dal."]
  },
  {
    name: "Sambar",
    region: "Tamil Nadu",
    ingredients: ["Toor dal", "Tamarind", "Sambar powder", "Drumstick", "Tomato", "Mustard seeds"],
    steps: ["Cook toor dal until soft.", "Cook vegetables with tamarind water and sambar powder.", "Add mashed dal and simmer.", "Temper mustard seeds and add to the sambar."]
  },
  {
    name: "Lemon Rice",
    region: "Tamil Nadu",
    ingredients: ["Cooked rice", "Lemon", "Mustard seeds", "Turmeric", "Peanuts", "Curry leaves"],
    steps: ["Heat oil and fry mustard seeds, peanuts, and curry leaves.", "Add turmeric and cooked rice.", "Switch off the heat and mix in lemon juice.", "Serve warm."]
  },
  {
    name: "Appam",
    region: "Kerala",
    ingredients: ["Rice batter", "Coconut milk", "Sugar", "Salt"],
    steps: ["Prepare and ferment appam batter.", "Heat an appam pan.", "Pour batter and swirl to make thin edges.", "Cover and cook until the centre is soft and the edges are crisp."]
  },
  {
    name: "Puttu",
    region: "Kerala",
    ingredients: ["Rice flour", "Grated coconut", "Water", "Salt"],
    steps: ["Moisten rice flour with salted water until crumbly.", "Layer coconut and flour in a puttu maker.", "Steam until cooked.", "Serve with kadala curry or banana."]
  },
  {
    name: "Bisibele Bath",
    region: "Karnataka",
    ingredients: ["Rice", "Toor dal", "Mixed vegetables", "Tamarind", "Bisibele bath powder", "Ghee"],
    steps: ["Cook rice and dal until soft.", "Cook vegetables with tamarind and spice powder.", "Combine everything and simmer.", "Finish with ghee."]
  },
  {
    name: "Pulihora",
    region: "Andhra Pradesh / Telangana",
    ingredients: ["Cooked rice", "Tamarind", "Peanuts", "Turmeric", "Mustard seeds", "Curry leaves"],
    steps: ["Prepare a thick tamarind mixture.", "Temper mustard seeds, peanuts, and curry leaves.", "Add turmeric and tamarind mixture.", "Mix with cooked rice."]
  },
  {
    name: "Poha",
    region: "Maharashtra",
    ingredients: ["Flattened rice", "Onion", "Peanuts", "Turmeric", "Mustard seeds", "Lemon"],
    steps: ["Rinse flattened rice briefly and drain.", "Fry peanuts, mustard seeds, and onion.", "Add turmeric and poha.", "Mix gently and finish with lemon."]
  },
  {
    name: "Misal Pav",
    region: "Maharashtra",
    ingredients: ["Sprouted moth beans", "Onion", "Tomato", "Misal masala", "Pav", "Farsan"],
    steps: ["Cook the sprouts until tender.", "Prepare a spicy onion-tomato gravy with masala.", "Add sprouts and simmer.", "Top with farsan and serve with pav."]
  },
  {
    name: "Dhokla",
    region: "Gujarat",
    ingredients: ["Besan", "Yogurt", "Lemon", "Eno fruit salt", "Mustard seeds", "Green chilli"],
    steps: ["Mix besan, yogurt, water, and seasoning into a batter.", "Add fruit salt just before steaming.", "Steam until cooked.", "Add a mustard seed and chilli tempering."]
  },
  {
    name: "Dal Baati",
    region: "Rajasthan",
    ingredients: ["Wheat flour", "Ghee", "Mixed dal", "Cumin", "Turmeric", "Salt"],
    steps: ["Knead wheat flour with ghee and water.", "Shape and bake baatis until cooked.", "Cook mixed dal with spices.", "Serve baatis with dal and ghee."]
  },
  {
    name: "Aloo Paratha",
    region: "Punjab",
    ingredients: ["Wheat flour", "Potato", "Green chilli", "Coriander", "Salt", "Ghee"],
    steps: ["Make wheat dough.", "Mash boiled potato with spices.", "Fill and roll the dough.", "Cook on a tawa with ghee until both sides are done."]
  },
  {
    name: "Litti Chokha",
    region: "Bihar",
    ingredients: ["Wheat flour", "Sattu", "Mustard oil", "Potato", "Eggplant", "Tomato"],
    steps: ["Prepare wheat dough and spiced sattu filling.", "Stuff and bake litti until cooked.", "Roast or cook vegetables and mash into chokha.", "Serve together."]
  },
  {
    name: "Khichdi",
    region: "North India",
    ingredients: ["Rice", "Moong dal", "Turmeric", "Cumin", "Ghee", "Salt"],
    steps: ["Wash rice and dal.", "Cook with water, turmeric, and salt until soft.", "Temper cumin in ghee.", "Mix the tempering into the khichdi."]
  }
];

const searchInput = document.getElementById("search");
const recipeList = document.getElementById("recipe-list");
const recipeDetails = document.getElementById("recipe-details");
const count = document.getElementById("count");

function showRecipes() {
  const searchText = searchInput.value.toLowerCase().trim();
  recipeList.innerHTML = "";
  recipeDetails.hidden = true;

  const results = recipes.filter(function(recipe) {
    const text = recipe.name + " " + recipe.region + " " + recipe.ingredients.join(" ");
    return text.toLowerCase().includes(searchText);
  });

  count.textContent = results.length + " recipe(s) found";

  if (results.length === 0) {
    recipeList.textContent = "No recipes found. Try another name or ingredient.";
    return;
  }

  results.forEach(function(recipe) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h2");
    title.textContent = recipe.name;

    const region = document.createElement("p");
    region.textContent = recipe.region;

    const button = document.createElement("button");
    button.textContent = "View Recipe";
    button.addEventListener("click", function() {
      showDetails(recipe);
    });

    card.append(title, region, button);
    recipeList.appendChild(card);
  });
}

function showDetails(recipe) {
  recipeDetails.innerHTML = "";
  recipeDetails.hidden = false;

  const title = document.createElement("h2");
  title.textContent = recipe.name;
  recipeDetails.appendChild(title);

  const ingredientsTitle = document.createElement("h3");
  ingredientsTitle.textContent = "Ingredients";
  recipeDetails.appendChild(ingredientsTitle);

  const ingredientsList = document.createElement("ul");
  recipe.ingredients.forEach(function(ingredient) {
    const item = document.createElement("li");
    item.textContent = ingredient;
    ingredientsList.appendChild(item);
  });
  recipeDetails.appendChild(ingredientsList);

  const stepsTitle = document.createElement("h3");
  stepsTitle.textContent = "Cooking Steps";
  recipeDetails.appendChild(stepsTitle);

  const stepsList = document.createElement("ol");
  recipe.steps.forEach(function(step) {
    const item = document.createElement("li");
    item.textContent = step;
    stepsList.appendChild(item);
  });
  recipeDetails.appendChild(stepsList);
  recipeDetails.scrollIntoView({ behavior: "smooth", block: "start" });
}

searchInput.addEventListener("input", showRecipes);
showRecipes();
