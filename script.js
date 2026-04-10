const recipes = [
    {
        title: 'Spaghetti Bolognese',
        ingredients: 'spaghetti, minced meat, tomato sauce, onion, garlic',
        instructions: 'Boil spaghetti, Brown minced meat, Add sauce, Mix together'
    },
    {
        title: 'Chicken Curry',
        ingredients: 'chicken, curry powder, coconut milk, onion, garlic',
        instructions: 'Brown chicken, Add onion and garlic, Stir in curry powder, Add coconut milk, Simmer'
    }
];


let recipeContainer = document.getElementById("recipes");
let addRecipeForm = document.getElementById("add-recipe-form");
let editingIndex = null;
addRecipeForm.addEventListener('submit', addRecipe);
function addRecipe(event) {
    event.preventDefault();
    let title = document.getElementById("title").value ;
    let ingredients = document.getElementById("ingredients").value ;
    let instructions = document.getElementById("instructions").value ;
    if (title==="" || ingredients==="" || instructions==="") {
        alert("Please fill in all fields");
        return;
    };
    let newRecipe = {
        title: title,
        ingredients: ingredients,
        instructions: instructions
    };
    if(editingIndex !==null) {
        recipes[editingIndex] = newRecipe;
        document.querySelector('button[type="submit"]').textContent = "Add Recipe";
        editingIndex = null;
        displayRecipes();
        addRecipeForm.reset();
    }
    else {
    recipes.push(newRecipe);
    let newIndex = recipes.length - 1; 
    displayNewRecipe(newRecipe, newIndex);
    addRecipeForm.reset();}
};
function displayRecipes () {
    recipeContainer.innerHTML = ""; 
   recipes.forEach((recipe, index)=> {
       displayNewRecipe(recipe, index);
   })
};
function displayNewRecipe (recipe, index) {
    let ingredientsArray = recipe.ingredients.split(',').map(ingredient => ingredient.trim());
        let instructionsArray = recipe.instructions.split(/,\s*/);
        let recipeCard = document.createElement('div');
        recipeCard.classList.add("recipe-card");
        let recipeTitle = document.createElement('div');
        recipeTitle.innerHTML = `<div class="recipe-title"> ${recipe.title} </div>`
        recipeCard.appendChild(recipeTitle);
        let ingredientsHeading = document.createElement('h4');
        ingredientsHeading.innerHTML = `<h4 class="recipe-section"> Ingredients: </h4>`;
        recipeCard.appendChild(ingredientsHeading);
        let ingredientContainer = document.createElement('ul');
        ingredientContainer.classList.add("ingredients-list");
        ingredientsArray.forEach(ingredient => {
            let li = document.createElement('li');
            li.textContent = `${ingredient}`;
            ingredientContainer.appendChild(li);
        });
        recipeCard.appendChild(ingredientContainer);
        let instructionHeading = document.createElement('h4');
        instructionHeading.innerHTML = `<h4 class="recipe-section"> Instructions: </h4>`;
        recipeCard.appendChild(instructionHeading);
        let instructionContainer = document.createElement('ol');
        instructionContainer.classList.add("instructions-list");
        instructionsArray.forEach(instruction => {
            let li = document.createElement('li');
            li.textContent = `${instruction}`;
            instructionContainer.appendChild(li);
        })
        recipeCard.appendChild(instructionContainer);
        let buttons = document.createElement('div');
        buttons.innerHTML = `<div class="btn"> 
        <button class="btn-edit">Edit</button>
        <button class="btn-delete">Delete</button>
        </div>`;
        recipeCard.appendChild(buttons);
        recipeContainer.appendChild(recipeCard);
        recipeCard.querySelector('.btn-edit').addEventListener('click', () => editRecipe(index))
        recipeCard.querySelector('.btn-delete').addEventListener('click', () => {
            deleteRecipe(index);
        });
    };
function editRecipe(index) {
    const recipe = recipes[index];
    document.getElementById("title").value = recipe.title;
    document.getElementById("ingredients").value = recipe.ingredients;
    document.getElementById("instructions").value = recipe.instructions;
    editingIndex = index;
    let saveRecipeButton = document.querySelector('button[type="submit"]');
    saveRecipeButton.textContent = "Save Recipe";

}
function deleteRecipe(index) {
    recipes.splice(index,1);
    displayRecipes();
};

displayRecipes(); // Call the function to display the recipes on page load