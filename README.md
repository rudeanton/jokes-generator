# Jokes generator

A one-page web application built with JavaScript that generates random jokes using a public REST API. It allows users to load new jokes on demand by clicking a button. It handles both single-line jokes and two-part jokes (setup + delivery), updating the content dynamically without reloading the page.

![App Screenshot](./screenshot.jpg)

## Features:

- Fetches data from a third-party API
- Uses async/await for handling asynchronous requests
- Supports different joke formats (single and two-part)
- Dynamic DOM upodates
- Basic error handling
- Responsive laypout with Flexbox

## Technologies:

- HTML5
- CSS3 (Flexbox)
- JavaScript (ES6+)
- Fetch API

## How it works

When th euser clicks the "load another" button the app sends a request to the joke API.

Aster receiving the response, it checks the type of joke and displays it on the screen.

## API

This project uses the public Joke API:
https://v2.jokeapi.dev/
