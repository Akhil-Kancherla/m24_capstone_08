/* Lesson 6 */
var addDragonInterval;
var gameTimer;



var canShoot = true;

function startGame() {
    $('#menu').hide();
    addDragonInterval = setInterval(addDragon, 1500);
    gameTimer = setInterval(countDown, 1000)

}

function addDragon() {
  var randomNum = Math.random() * 7;
  randomNum = Math.floor(randomNum);
  
  // Lesson 7 - Bonus
  var randomSpeed = Math.random() * (10 - 3 + 1) + 3;
  randomSpeed = Math.floor(randomSpeed);
  
  // Lesson 6
  var yPositions = [300, 415];
  var randomY = yPositions[Math.floor(Math.random()*yPositions.length)];
  var dragon = $("<img class='dragon' src='images/dragon" + randomNum + ".png'>");

  $("#canvas").append(dragon);
  $(dragon).animate({left:'-250px'}, randomSpeed * 1000);
  $(dragon).css('top', randomY + "px")
}

// Lesson 7
function shootArrow(event) {

    if(!canShoot){
        return;
    }

    // Lesson 7
    var arrow = $("<img src='images/arrow1.png' class='arrow'>");
    $('#canvas').append(arrow);
  
    var fire = {
        'top': '1000px'
    }
    
    var towerLocation = $(event.currentTarget).position();
    var towerWidth = $(event.currentTarget).width();

    var arrowCSS = {
        'left': towerLocation.left + towerWidth/2,
        'top': towerLocation.top
    }
    $(arrow).css(arrowCSS);
    
    $(arrow).animate(fire, 1500);
  
    // Lesson 7 - HW1
    $(event.currentTarget).animate({paddingTop: '10px'}, 25);
    $(event.currentTarget).animate({paddingTop: 0}, 50);


    canShoot = false;
    setTimeout(enableShoot, 750)
}


function enableShoot(){
    canShoot = true;
}

function checkCollision() {
    var arrowCollided = collision($('.dragon'), $('.arrow'));
    var castleCollided = collision($('.dragon'), $('.castle'));

    // Lesson 7
    if (arrowCollided) {
        $(arrowCollided).remove();
        // Lesson 7 - HW2
        coins = coins + 1;
        $('#num-coins').text(coins);
    }
  
    if (castleCollided) {
        $(castleCollided).remove();

        if (health >= 1) {
            health = health - 1;
            $('#num-health').text(health);
            
        }
        if (health <= 0) {
            loseGame();
        }
    }
}

function loseGame() {
    clearInterval(addDragonInterval);
    clearInterval(gameTimer);
    $('#menu').show();
    
     var endMessage = `
         <img src="images/dragon3.png" id="end-image">
         <h2>The Kingdom has been defeated!</h2>
         <a href="game.html">Try again</a>
     `;
  
    $('#menu').html(endMessage);
}

function countDown() {
    if (timeLeft <= 0) {
        clearInterval(gameTimer);
        clearInterval(addDragonInterval);
        winGame();
    } else {
        timeLeft = timeLeft - 1;
        $('#num-time').text(timeLeft);
    }
    
    var highScore = localStorage.getItem("High Score");
    if (coins > highScore) {
        localStorage.setItem("High Score", coins);
    }
    $('#high-score').text("High Score:" + highScore)
}

function winGame() {
    clearInterval(addDragonInterval);
    clearInterval(gameTimer);
    $('#menu').show();
     var endMessage = '<img src="images/castle4.png" id="end-image"><h2>You have defeated the dragons!</h2><a href="game.html">Play again</a>';
    $('#menu').html(endMessage); 
}

// Lesson 7
$('.tower').click(shootArrow);

setInterval(checkCollision, 10);

var health = 10;
var coins = 0; // Lesson 7 - HW2
var timeLeft = 60; 

// Lesson 6
$('#start-button').click(startGame);
$('#high-score').text("High Score: " + localStorage.getItem('High Score'));