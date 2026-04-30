const recipes = [
  {
    name: "Strawberry Pancakes",
    category: "breakfast",
    description: "Fluffy pancakes topped with strawberries & honey 🍓",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "1 cup flour",
      "1 egg",
      "1 cup milk",
      "1 tbsp sugar",
      "1 tsp baking powder",
      "Strawberries",
      "Honey / syrup"
    ],
    steps: [
      "Mix flour, sugar, baking powder.",
      "Add milk and egg, mix well.",
      "Pour batter on hot pan.",
      "Flip when bubbles appear.",
      "Top with strawberries and honey."
    ]
  },
  {
    name: "Chocolate Lava Cake",
    category: "dessert",
    description: "Soft chocolate cake with gooey lava center 🍫",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "1/2 cup dark chocolate",
      "1/4 cup butter",
      "1 egg",
      "2 tbsp sugar",
      "2 tbsp flour"
    ],
    steps: [
      "Melt chocolate and butter.",
      "Mix egg and sugar.",
      "Add flour and melted chocolate.",
      "Bake 10 minutes at 200°C.",
      "Serve warm and enjoy!"
    ]
  },
  {
    name: "Creamy Alfredo Pasta",
    category: "lunch",
    description: "Creamy pasta with garlic and parmesan 🍝",
    image: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "Pasta",
      "2 tbsp butter",
      "1 cup cream",
      "Garlic",
      "Parmesan cheese",
      "Salt & pepper"
    ],
    steps: [
      "Boil pasta until soft.",
      "Cook garlic in butter.",
      "Add cream and cheese.",
      "Mix pasta with sauce.",
      "Serve hot with herbs."
    ]
  },
  {
    name: "Mango Smoothie",
    category: "drinks",
    description: "Sweet mango smoothie with ice 🥭",
    image: "https://images.unsplash.com/photo-1585238342028-4b61f61e3c1f?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "1 mango",
      "1 cup milk",
      "Ice cubes",
      "1 tbsp honey"
    ],
    steps: [
      "Peel and cut mango.",
      "Add mango, milk, honey, ice to blender.",
      "Blend until smooth.",
      "Serve chilled."
    ]
  },
  {
    name: "Vanilla Cupcakes",
    category: "dessert",
    description: "Soft vanilla cupcakes with cute icing 🧁",
    image: "https://images.unsplash.com/photo-1614707267537-2f9b2c8d3b8d?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "1 cup flour",
      "1/2 cup sugar",
      "1 egg",
      "1/2 cup milk",
      "1 tsp vanilla",
      "Buttercream frosting"
    ],
    steps: [
      "Mix flour and sugar.",
      "Add egg, milk, vanilla.",
      "Bake 18 mins at 180°C.",
      "Let cool then frost.",
      "Decorate and enjoy!"
    ]
  }
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function displayRecipes(recipeArray) {
  const recipeList = document.getElementById("recipeList");
  recipeList.innerHTML = "";

  recipeArray.forEach((recipe, index) => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <div class="card-content">
        <h3>${recipe.name}</h3>
        <p>${recipe.description}</p>
      </div>
    `;

    card.onclick = () => openModal(index);

    recipeList.appendChild(card);
  });
}

function displayFavorites() {
  const favoriteList = document.getElementById("favoriteList");
  favoriteList.innerHTML = "";

  if (favorites.length === 0) {
    favoriteList.innerHTML = "<p>No favorites yet 😭💔</p>";
    return;
  }

  favorites.forEach((recipe) => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <div class="card-content">
        <h3>${recipe.name}</h3>
        <p>${recipe.description}</p>
      </div>
    `;

    favoriteList.appendChild(card);
  });
}

function filterCategory(category) {
  if (category === "all") {
    displayRecipes(recipes);
  } else {
    const filtered = recipes.filter(r => r.category === category);
    displayRecipes(filtered);
  }
}

function searchRecipes() {
  const input = document.getElementById("searchInput").value.toLowerCase();

  const filtered = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(input) ||
    recipe.description.toLowerCase().includes(input)
  );

  displayRecipes(filtered);
}

function scrollToRecipes() {
  document.getElementById("recipes").scrollIntoView({ behavior: "smooth" });
}

function scrollToContact() {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

function sendMessage(event) {
  event.preventDefault();

  document.getElementById("statusMessage").innerText =
    "Message sent 💌 Ayesha will reply soon!";

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}

function openModal(index) {
  const recipe = recipes[index];

  document.getElementById("recipeModal").style.display = "block";
  document.getElementById("modalImage").src = recipe.image;
  document.getElementById("modalTitle").innerText = recipe.name;
  document.getElementById("modalDesc").innerText = recipe.description;

  const ingredientsList = document.getElementById("modalIngredients");
  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    ingredientsList.appendChild(li);
  });

  const stepsList = document.getElementById("modalSteps");
  stepsList.innerHTML = "";
  recipe.steps.forEach(step => {
    const li = document.createElement("li");
    li.innerText = step;
    stepsList.appendChild(li);
  });

  const favBtn = document.getElementById("favBtn");

  if (favorites.some(f => f.name === recipe.name)) {
    favBtn.innerText = "Remove from Favorites 💔";
    favBtn.onclick = () => removeFromFavorites(recipe);
  } else {
    favBtn.innerText = "Add to Favorites ❤️";
    favBtn.onclick = () => addToFavorites(recipe);
  }
}

function closeModal() {
  document.getElementById("recipeModal").style.display = "none";
}

window.onclick = function(event) {
  const modal = document.getElementById("recipeModal");
  if (event.target === modal) {
    closeModal();
  }
};

function addToFavorites(recipe) {
  favorites.push(recipe);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  displayFavorites();
  closeModal();
}

function removeFromFavorites(recipe) {
  favorites = favorites.filter(f => f.name !== recipe.name);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  displayFavorites();
  closeModal();
}

displayRecipes(recipes);
displayFavorites();
