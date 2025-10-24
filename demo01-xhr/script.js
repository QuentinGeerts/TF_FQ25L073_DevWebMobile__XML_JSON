
window.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("container");
  
  const btnTxt = document.getElementById("btn1");
  const btnXml = document.getElementById("btn2");
  const btnJson = document.getElementById("btn3");

  btnTxt.addEventListener("click", fetchTxt);
  btnXml.addEventListener("click", fetchXml);
  btnJson.addEventListener("click", fetchJson);

  /**
   * Permet de retourner l'objet XHR
   *
   * @return {XMLHttpRequest | ActiveXObject} 
   */
  function getXHR () {
    return window.XMLHttpRequest 
    ? new XMLHttpRequest() 
    : new ActiveXObject("Microsoft.XMLHTTP");
  }

  /**
 *
 *
 * @param {string} url
 * @param { { type: "get" | "post" | "put" | "delete", body: Document | XMLHttpRequestBodyInit | null, format: "text" | "xml"  } } options
 * @returns {Promise<string | Document | null>}
 */
async function fetchResponse(url, { type = "get", body = null, format = "text" } = { body: null, type: "get", format: "text" }) {

  console.log('type :>> ', type);
  console.log('body :>> ', body);
  console.log('format :>> ', format);

  return new Promise((resolve, reject) => {
    const xhr = getXHR();

    xhr.onreadystatechange = function () {
      if (this.readyState === 4) {
        if (this.status === 200) {
          console.log("OK");
          switch (format) {
            case 'text': 
              resolve(xhr.responseText);
              break;
            case 'xml': 
              resolve(xhr.responseXML);
              break;
            default: 
              resolve(xhr.response);
          }
        } else {
          reject(new Error(`Erreur HTTP: ${this.status}`));
        }
      }
    };

    xhr.open(type, url);
    xhr.send(body);
  });
}

  async function fetchTxt () {
    //#region A la mano
    // const xhr = getXHR();

    // xhr.onreadystatechange = function () {
    //   // readyState:
    //   // - 0: UNSENT
    //   // - 1: OPENED
    //   // - 2: HEADERS_RECEIVED
    //   // - 3: LOADING
    //   // - 4: DONE
      
    //   // status:
    //   // - 0, 200, 400, ...
    //   if (this.readyState === 4 && this.status === 200) {
    //     console.log(xhr.responseText);
    //   }
    // }

    // // Open permet de paramétrer la requête
    // // - methode: type de la requête [get, post, put, patch, delete, ...]
    // // - URL: chemin d'accès vers la source
    // // - async: booléen (défaut: true) requête synchrone ou asynchrone
    // // - user: nom d'utilisateur pour l'authentification
    // // - password: mot de passe pour l'authentification
    // xhr.open('GET', './demo.txt');

    // // Envoyer la requête
    // xhr.send();

    //#endregion

    const responseTxt = await fetchResponse('demo.txt');
    console.log('responseTxt :>> ', responseTxt);
    container.textContent = responseTxt;

  }

  async function fetchXml () {
    const responseXml = await fetchResponse('anilist.xml', { format: "xml" });
    console.log('responseXml :>> ', responseXml);

    container.textContent = "";
    
    const animes = responseXml.getElementsByTagName("anime");
    
    const table = document.createElement("table");
    const headingRow = document.createElement("tr");
    const headingTitle = document.createElement("th");
    const headingWatchedEpisodes = document.createElement("th");
    const headingEpisodes = document.createElement("th");

    headingTitle.textContent = "Titre";
    headingWatchedEpisodes.textContent = "👀";
    headingEpisodes.textContent = "Nb Épisodes";

    container.append(table);
    table.append(headingRow);
    headingRow.append(headingTitle, headingWatchedEpisodes, headingEpisodes)


    // Extraire chaque information dans un anime (pour tous les animes)
    for (const anime of animes) {
      const title = anime.querySelector("series_title").textContent;
      const status = anime.querySelector("my_status").textContent;
      const watchedEpisodes = anime.querySelector("my_watched_episodes").textContent;
      const episodes = anime.querySelector("series_episodes").textContent;
            
      const animeRow = table.appendChild(document.createElement('tr'));

      const animeTitle = animeRow.appendChild(document.createElement('td'));
      const animeWE = animeRow.appendChild(document.createElement('td'));
      const animeEpisodes = animeRow.appendChild(document.createElement('td'));

      animeTitle.textContent = title;
      animeWE.textContent = watchedEpisodes;
      animeEpisodes.textContent = episodes;

    }

  }

  async function fetchJson () {
    const responseText = await fetchResponse("personnes.json");

    const response = JSON.parse(responseText);
    const personnes = response.personnes;

    console.log('personnes :>> ', personnes);
    console.log('personnes[0] :>> ', personnes[0]);
    console.log('personnes[0].firstname :>> ', personnes[0].firstname);
  }

});
