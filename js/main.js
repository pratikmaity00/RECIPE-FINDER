// const api = `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipe_name}`;

const wrapper = document.querySelector(".wrapper");
const searchRes = document.querySelector(".search-res");
const searchResMain = document.querySelector(".search-res-main");

const childDiv = document.getElementById('child');
const modal = document.getElementById('modal');

const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const recipe_name = document.querySelector(".inp").value;
  searchRecipe(recipe_name);
  form.reset();
});

async function searchRecipe(recipe_name) {
  try {
    wrapper.innerHTML = "";
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipe_name}`,
      { method: "GET" },
    );

    searchRes.textContent = recipe_name;
    searchResMain.classList.remove("hidden");

    if (res.ok) {
      let data = await res.json();
    //   console.log(data.meals);
      if (data.meals === null) {
        wrapper.classList.remove("grid");
        wrapper.classList.add("text-center");
        wrapper.innerHTML = "Soory! No Recipes Found.";
        return;
      }

      if (!wrapper.classList.contains("grid")) {
        wrapper.classList.add("grid");
      }
      if (wrapper.classList.contains("text-center")) {
        wrapper.classList.remove("text-center");
      }

      data.meals.forEach((obj) => {
        let div = document.createElement("div");
        div.className =
          "rounded-md bg-gray-100 overflow-hidden hover:translate-y-[-3px] hover:shadow-sm transition-all ease-linear";
        div.innerHTML = `
                <figure class="overflow-hidden group">
                    <img class="h-40 w-full object-cover group-hover:scale-105 transition ease-in-out delay-75" loading="lazy" src="${obj.strMealThumb}" alt="${obj.strMeal}">
                </figure>
                <div class="p-4">
                    <h2 class="text-xl font-medium mb-2">${obj.strMeal}</h2>
                    <p class="inline-block p-1 bg-orange-300 rounded-xl mb-4">${obj.strCategory}</p>
                    <button class="bg-green-500 px-4 py-2 rounded-sm font-medium block cursor-pointer hover:shadow-md hover:shadow-green-300 transition-all" data-micromodal-trigger="modal-1" onclick="getDetails('${obj.idMeal}')">Explore Recipie</button>
                </div>
                `;
        wrapper.appendChild(div);
      });
    } else {
    //   console.log(res.status);
      wrapper.classList.remove("grid");
      wrapper.classList.remove("text-center");
      wrapper.innerHTML = "Soory! No Recipes Found.";
    }
  } catch (err) {
    // console.log(err);
    wrapper.classList.remove("grid");
    wrapper.classList.remove("text-center");
    wrapper.innerHTML = "Soory! Your Query Not Fetched.";
  }
}

async function getDetails(id) {
    try {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,{method:'GET'});

        if(res.ok) {
            let data = await res.json();
            // console.log(data.meals);

            childDiv.classList.add('hidden');
            modal.classList.remove('hidden');
            document.querySelector('body').classList.add('bg-gray-200')
            let {strMeal, strInstructions, strYoutube, strIngredient1, strIngredient2, strIngredient3,strIngredient4, strIngredient5, strIngredient6, strMeasure1, strMeasure2, strMeasure3, strMeasure4, strMeasure5, strMeasure6} = data.meals[0];

            modal.innerHTML = `
            <div class="flex justify-between gap-2">
                <h3 class="text-xl font-medium text-orange-400 mb-2">${strMeal}</h3>
                <button class="cursor-pointer" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <p class="text-gray-400 text-sm mb-3">${strInstructions}</p>
            <p class="text-center mb-2 text-red-400 font-medium">Ingridents</p>
            <ul class="flex flex-col items-center gap-2 mb-4">
                <li>
                    <i class="fa-solid fa-spoon text-orange-500"></i>
                    <span>${strIngredient1} - </span> <span>${strMeasure1}</span>
                </li>
                <li>
                    <i class="fa-solid fa-spoon text-orange-500"></i>
                    <span>${strIngredient2} - </span> <span>${strMeasure2}</span>
                </li>
                <li>
                    <i class="fa-solid fa-spoon text-orange-500"></i>
                    <span>${strIngredient3} - </span> <span>${strMeasure3}</span>
                </li>
                <li>
                    <i class="fa-solid fa-spoon text-orange-500"></i>
                    <span>${strIngredient4} - </span> <span>${strMeasure4}</span>
                </li>
                <li>
                    <i class="fa-solid fa-spoon text-orange-500"></i>
                    <span>${strIngredient5}  - </span> <span>${strMeasure5}</span>
                </li>
                <li>
                    <i class="fa-solid fa-spoon text-orange-500"></i>
                    <span>${strIngredient6} - </span> <span>${strMeasure6}</span>
                </li>
            </ul>
            <div class="text-center">
                <a
                href="${strYoutube}"
                class="inline-block px-4 py-2 rounded-sm bg-orange-400 text-white font-medium hover:-translate-y-1 transition"
                data-fancybox
                data-width="640"
                data-height="360"
                ><i class="fa-solid fa-circle-play"></i> Watch Recipe</a>
            </div>
            `;
        }
        else {
            // console.log(res.status);
            childDiv.classList.add('hidden');
            modal.classList.remove('hidden');
            document.querySelector('body').classList.add('bg-gray-200');
            modal.innerHTML = `
            <div class="flex justify-between gap-2">
                <h3 class="text-xl font-medium text-orange-400 mb-2">${res.status}!Sorry No Deatils Found!</h3>
                <button class="cursor-pointer" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
            </div>
            `;
        }
    }catch(err) {
        // console.log(err);
        childDiv.classList.add('hidden');
            modal.classList.remove('hidden');
            document.querySelector('body').classList.add('bg-gray-200');
            modal.innerHTML = `
            <div class="flex justify-between gap-2">
                <h3 class="text-xl font-medium text-orange-400 mb-2">Oops! Network Error Ocuurs!</h3>
                <button class="cursor-pointer" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
            </div>
            `;
    }
}


function closeModal() {
    modal.classList.add('hidden');
    childDiv.classList.remove('hidden');
}

