let interval = null;
let timeleft = 0;
let initialTime = 30000;
let timer = document.getElementById('time');
 let gameOver = false;
 let gameAgain = document.getElementById('gameOverScreen');
// const endSound = new Audio('sounds/end.mp3');
let game = document.getElementById('gameContent')

let image_path = 'images/';
let cardsArray = [];
let cardLength = 30;
 createDeck();

function startGame (){
 changeCards();
 if (interval !== null) return;
    timeleft = initialTime;
   interval = setInterval(() => {
    timeleft -= 1000
   let counter = Math.floor((timeleft % (1000*60)/1000));
    let formattedCounter = String(counter).padStart(1,"0")
    //let timer = document.getElementById('time');
    timer.textContent = formattedCounter;
    if (counter <= 0){
        stopTime(); 
        //добавить звуковой сигнал
       
    //добавить останову таймера по клику (если ребенок закончил раньше таймера)
    } 
    ;
//}
},1000)

/* if (cardsArray.length === 0) {
        endSound.play();
        return;
    }*/

    
}


function createDeck() {
    cardsArray = [];

    for (let i = 1; i <= cardLength; i++) {
        cardsArray.push(i);
    }

    shuffle(cardsArray);
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let randomIndex = Math.floor(Math.random() * (i + 1));

        // меняем элементы местами
        [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
    }
}

function changeCards(){
  //  menu.style.display = 'none' 
   // game.style.display = 'block'
   if (cardsArray.length === 0) {
        console.log("Карты закончились");//сделать попап
        return;
    }

    let card_id = cardsArray.pop();
     document.querySelector('.card')
        .setAttribute('src', image_path + card_id + ".jpg");

     if (cardsArray.length === 0) {

        gameAgain.style.display = 'flex'

       // document.getElementById('endSound').play();

        return;
    }
    }

    function restartGame() {
    createDeck();
    //clearInterval(interval);
        interval = null;
        timer.textContent = '00';
        gameAgain.style.display = 'none'
}
   
//}
function stopTime (){
 if (interval !== null) {
        clearInterval(interval);
        interval = null;
    }
    console.log("Таймер остановлен");
    
}

function toggleMenu() {
    const menu = document.getElementById("dropdownContent");

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

 let popup = document.getElementById('popup')
function  closePopup() {
        let input = document.querySelectorAll('input')
        Array.from(input).forEach(item => {
            item.value =''
        })
     
        popup.style.display = 'none';
       window.location.href = "title.html";

      }

      function toFinishGame(){
        gameOver = true;
       // whoIsWinner ();
        game.style.display = 'none'
        popup.style.display = 'block';
        return;
     }

     function whoIsWinner (){
    let  winner = '';
    let friend = '';
    let winnerName_1 = document.getElementById('pl_1').value
    let winnerName_2 = document.getElementById('pl_2').value
     
     if( score >  score_2){
         winner = winnerName_1
     }
     if (score_2 > score ) {
         winner = winnerName_2
     }
     if (score_2 == score){
            friend = 'Победила дружба!'
     }
     addWinnerName(winner,friend);
 }
 
    let score = 0;
    function getScoresToPlayerFirst (){
        score ++;
        let writeScore = document.getElementById('score_for_1').innerText = score;
    }

    let score_2 = 0;
    function getScoresToPlayerSecond (){
        score_2 ++;
        let writeScore2 = document.getElementById('score_for_2').innerText = score_2;
    }

    let namePlace = document.getElementById('name')
     function addWinnerName(winner,friend){
            namePlace.innerHTML = "Победитель," + winner;
            if (friend !== ''){
                namePlace.innerHTML = friend;
            }
     }






    




