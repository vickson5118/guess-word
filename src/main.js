import './style.css'
import {createInputFields, generateRandomWord, handleInput, resetGame} from "./script.js";

document.querySelector('#app').innerHTML = `
  <div class="game-container">
    <h1>Word Scramblle</h1>
    <p class="word-scramblle-container"></p>
    
    <div class="tries-mistake-container">
        <div>Tries <span>(0/5)</span>: 
            <span class="check-code"></span>
            <span class="check-code"></span>
            <span class="check-code"></span>
            <span class="check-code"></span>
            <span class="check-code"></span>
        </div>
        <div class="mistake-container">Mistakes: <span></span></div>
    </div>
    <div class="input-container">
        <form>
        </form>
   </div>
   
   <div class="button-container">
        <button class="random-btn" type="button">Random</button>
        <button class="reset-btn" type="button">Reset</button>
    </div>
    
  </div>
`



const startGame = () => {
    const currentWord = generateRandomWord()
    document.querySelector('.word-scramblle-container').textContent = currentWord
    createInputFields(currentWord.length)
    document.querySelectorAll('input[type=text]').forEach(element =>{
        element.addEventListener('input', (event) => handleInput(event))
    })
}


//Initialiser le jeu
startGame()

document.querySelector('.random-btn').addEventListener('click', () =>{
  startGame()
})

document.querySelector('.random-btn').addEventListener('click', () =>{
    resetGame()
    startGame()
})

document.querySelector('.reset-btn').addEventListener('click', () =>{
    resetGame()
})