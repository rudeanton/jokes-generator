const loadBtn = document.getElementById("loadJokeBtn");
const jokeText = document.getElementById("loadingJoke");

async function loadJoke() {
  try {
    const jokeApi = await fetch(
      "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit",
    );
    const response = await jokeApi.json();
    if (!response.joke) {
      jokeText.textContent = response.setup + " " + response.delivery;
    } else {
      jokeText.textContent = response.joke;
    }
  } catch (error) {
    console.error(error);
  }
}

loadBtn.addEventListener("click", loadJoke);
