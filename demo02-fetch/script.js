

window.addEventListener("DOMContentLoaded", async () => {
  
  const resultContainer = document.getElementById("result");
  const form = document.forms.namedItem("my-form");
  form.addEventListener("submit", async (e) => {
    // Empêcher le comportement par défaut
    e.preventDefault()

    // Gérer le formulaire
    handleForm();
  });
  const countryInput = form.elements['country'];

  const COUNTRIES_API = "https://restcountries.com/v3.1/all?fields=name,cca2,translations";
  const AGIFY_API = "https://api.agify.io";

  const countries = await loadCountries();

  // Tri du tableau
  countries.sort((a, b) => {
    if (a.translations.fra.common > b.translations.fra.common) return 1;
    else if (a.translations.fra.common < b.translations.fra.common) return -1;
    else return 0;
  });

  for (const country of countries) {
    const option = countryInput.appendChild(document.createElement("option"));
    option.textContent = country.translations.fra.common;
    option.setAttribute("value", country.cca2);
  }
  
  async function handleForm() {
    const { name, country } = form.elements;
    
    if (!name.value) return;
    
    let url = AGIFY_API + "?name=" + name.value;
    if (country.value) url += '&country_id=' + country.value;
    
    const response = await (await fetch (url)).json();

    if (response.count > 0)
      resultContainer.textContent = `${response.name} est agé de ${response.age} ans en ${country.value}.`;
    else
      resultContainer.textContent = `Aucune personne du nom de ${response.name} trouvée`;
  }

  async function loadCountries () {
    return await (await fetch(COUNTRIES_API)).json(); 
  }
})