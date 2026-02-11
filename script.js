'use strict'
const submit = document.querySelector('#submit')
const score = document.querySelector('#score')
const body = document.querySelector('body')
const stats = document.querySelector('#stats')
const guessBox = document.querySelector('#guess')
const showdown = document.querySelector('#secretNumber')
const again = document.querySelector('#again')
const highestScore = document.querySelector('#highestScore')

let highscore = 0
let scoreValue = 20
highestScore.innerHTML = 0


let secretNumber = Math.trunc(Math.random() * 1000) + 1

 function takeAGuess() {
    let guessString = document.querySelector('#guess').value
    let guess = Number(guessString)
    if(scoreValue < 1) {
        alert('You lost!')
        restart()
    } else {if(!guess) {
        stats.innerHTML = 'Not a valid number (guess must be higher then 0)'
    } else {if(guess === secretNumber) {
        stats.innerHTML = 'You guessed it right!!!'
        body.style.backgroundColor = 'green'
        showdown.innerHTML = secretNumber
        submit.style.visibility = 'hidden'
        guessBox.style.visibility = 'hidden'
        if(scoreValue > highscore) {
            highscore = scoreValue
            highestScore.innerHTML = scoreValue
        }
    } else if(guess > secretNumber) {
        stats.innerHTML = 'Your guess was too high ( > )'
        scoreValue--
        score.innerHTML = scoreValue
    } else if(guess < secretNumber) {
        stats.innerHTML = 'Your guess was too low ( < )'
        scoreValue--
        score.innerHTML = scoreValue

    } }}

    

    
 }


 function restart() {
    secretNumber = Math.trunc(Math.random() * 1000) + 1
    scoreValue = 20
    body.style.backgroundColor = 'gray'
    stats.innerHTML = 'Waiting for guess...'
    score.innerHTML = scoreValue
    showdown.innerHTML = '?'
    submit.style.visibility = 'visible'
    guessBox.style.visibility = 'visible'
}


again.addEventListener('click' , restart)
submit.addEventListener('click' , takeAGuess)