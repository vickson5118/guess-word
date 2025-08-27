const words = ["example", "javascript", "coding", "challenge"];
let currentWord = "";
let tries = 0;
let mistakes = "";

/**
 * Melanger le mot
 * @param word
 * @returns {string}
 */
function scrambleWord(word) {
    //Ce tableau contiendra les index deja choisi par le hasard
    let wordIndexChoose = []
    let newWord = ""

    //on boucle sur le mot et on s'assure que l'index n'a pas deja été choisi avant de l'ajouter au nouveau mot
    let index = 0;
    while(index < word.length) {
        const random = Math.floor(Math.random() * word.length)
        if(!wordIndexChoose.includes(random)) {
            newWord += word[random];
            wordIndexChoose.push(random);
            index++;
        }
    }
    //On s'assure que dans le cas ou cela ramenera le même mot on rappelle la fonction
    if(newWord === word){
        scrambleWord(word);
    }
    return newWord
}

/**
 * Generer un nouveau mot
 * @returns {string}
 */
export function generateRandomWord() {
    currentWord = words[Math.floor(Math.random() * words.length)];
    return scrambleWord(currentWord)
}

/**
 * Creation des champs input en fonction de la longueur du mot
 * @param length
 */
export function createInputFields(length) {
    let html = ''
    for (let i = 0; i <length; i++) {
        html += "<input type='text' name='" + i + "' id='" + i + "' maxLength='1' />"
    }
    document.querySelector('form').innerHTML = html
    document.querySelector('form input').focus()
}

function checkWord(word) {
    if(word === currentWord){
        alert("Congratulations")
        document.querySelector('.random-btn').click()
    }else{
        //verification de la proposition afin de supprimer les mauvaises lettres
        for(let i = 0; i < currentWord.length; i++){
            if(word[i] !== currentWord[i]){
                mistakes += word[i]+", "
                document.querySelectorAll('input')[i].value = ""
            }
        }
        mistakes = mistakes.trim().substring(0, mistakes.trim().length-1);
        tries++

        //reinitialisation du jeu si le nombre d'erreurs depasse 5
        if(tries > 5){
            alert("Sorry, the proposal is not correct. The correct word was "+currentWord)
            document.querySelector('.random-btn').click()
        }

       document.querySelector('.tries-mistake-container div>span').textContent = "("+tries+"/5)";
        document.querySelector('.mistake-container span').textContent = mistakes
        document.querySelectorAll('.tries-mistake-container span.check-code').forEach((element, key) => {
            if(key < tries){
                element.style.backgroundColor = "white"
            }
        })
        mistakes = ""
    }
}

export function handleInput(event) {
    const wordLength =  document.querySelectorAll('input').length -1

    let proposalWord = ""
    let isOkForCheck = true

   document.querySelectorAll('input')

    //permettre au focus d'aller sur le champ suivant une fois que l'on a rentré une lettre
    if(parseInt(event.target.id) < wordLength && event.target.value.match(/[a-z]/g) !== null){
        document.querySelectorAll('input')[parseInt(event.target.id) +1].focus()
    }else if(parseInt(event.target.id) === wordLength){
        document.querySelectorAll('input')[wordLength].blur()
    }

    //s'assurer que tous les champs sont remplis afin de faire la verification du mot
    document.querySelectorAll('input').forEach((element) => {
        if(element.value === ""){
            isOkForCheck = false
        }else{
            proposalWord += element.value;
        }
    })

    if(isOkForCheck){
        setTimeout(function() {
            checkWord(proposalWord);
        },300)
    }
}

/**
 * Mise à zero du jeu
 */
export function resetGame() {
    tries = 0;
    mistakes = ""
    document.querySelectorAll('input').forEach((element) => {
        element.value = "";
    })
    document.querySelector('.mistake-container span').textContent = mistakes
    document.querySelector('.tries-mistake-container div>span').textContent = "("+tries+"/5)";
    document.querySelectorAll('.tries-mistake-container span.check-code').forEach((element) => {
        element.style.backgroundColor = "#97A3B6"
    })
}