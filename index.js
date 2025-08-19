// GAME CONSTENT //
const gameBoard = document.querySelector('#gameBoard');
const ctx = gameBoard.getContext("2d") ;
const BOARD_WIDTH = 1280;
const BOARD_HEIGHT = 720;
// GAME CONSTANTS //
var frame = 1 ;


// GAME VARIABLES //
// background animated recipes//
var spaceX = BOARD_WIDTH ;
var spaceY = BOARD_HEIGHT / 2 - 200;
// background animated recipes//

var keys = {};
var playerMovement = { x: 200 , y: 200, vy: 0 };
var yp= playerMovement.y ; 
var PlayerHealth = 100 ;
var Speed = 50 ;
var gravity = 0.5;  
let thrust = -1; 
let isThrusting = false;
var PlayerDamage = 10 ;
// jetpack //
var Fuel = 100 ;
var fuelburnTime = 100; 
var sndJet = new Audio("./assets/sound/jet.m4a");
var sndLowFuel = new Audio("./assets/sound/lowFuel.wav");
var fuelburnAmount = 0.1; 
// jetpack //

var sprFolder = "./assets/";
var sprBackground = (sprFolder + "background.png");
var sprPlayerfalling = (sprFolder + "playerfalling.png");
var sprPlayerflying = (sprFolder + "playerflaying.png");
var sprSpaceship1 = (sprFolder + "spaceship1.png");
var sprSpaceship2 = (sprFolder + "spaceship2.png");

var Fuelbox = {
    x: 500,
    y: 300,
    width: 30,
    height: 30
};

// GAME VARIABLES //

// Player Controller //
document.addEventListener('keydown', (event) => {
     keys[event.code] = true;
    if (event.code === 'Space') {
        yp += 10;
        if (sndJet.paused){
            sndJet.play();
        }
      
        if(Fuel >= 0 +1){
            
            isThrusting = true;
            console.log("jetactive") ;
            
        }
        
    }
});

document.addEventListener('keyup', (event) => {
    if (event.code === "Space") {
        
        sndJet.pause();
        sndJet.currentTime= 0 ;
        
        isThrusting = false;
        
        
    }
    keys[event.key] = false;
});
          
// GAME MAP //
var gameMap = {
    width: BOARD_WIDTH,
    height: BOARD_HEIGHT,
    background: sprBackground
};
function drawGameMap() {
    const backgroundImage = new Image();
    backgroundImage.src = gameMap.background;
    ctx.drawImage(backgroundImage, 0, 0, gameMap.width, gameMap.height);
}


//PLAYER //
class Player {
    constructor(x, y, width, height , spaceship , playerFalling) {
        this.x = playerMovement.x;
        this.y = y;
        this.width = width; 
        this.height = height;
        this.spaceShip = spaceship ;
        this.playerFalling = playerFalling;
    }
    

    draw() { 
         
         let playerImage = new Image();
         
         let spaceShip = new Image();
         let index ;
         let indexplayer ;
         
         
         if(this.spaceship){
            index = sprSpaceship1 ;

         } 
         if(!this.spaceship){
            index = sprSpaceship2 ;

         }
         if(!this.playerFalling ){
            indexplayer = sprPlayerfalling;
         }
         if(this.playerFalling){
            indexplayer = sprPlayerflying;
         }
        playerImage.src = indexplayer;
         spaceShip.src = index;
         ctx.drawImage(spaceShip, spaceX, spaceY, 80, 80);
         
         ctx.drawImage(playerImage, playerMovement.x , playerMovement.y, this.width, this.height);
        


    } 

    animate() {
        ctx.clearRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);
        
        
       
        playerMovement.vy += gravity;
        
        if (keys["ArrowLeft"]) {
            playerMovement.x -= 5;
          }
        if (keys["ArrowRight"]) {
              playerMovement.x += 5;
            }
        if (isThrusting){
            playerMovement.vy += thrust ;
            
            
            Fuel -= fuelburnAmount;
            
        }
        else{
            this.playerFalling = false; 
        }
        if(Fuel.toFixed(0) == 0){
            Fuel = 0;
        }

        playerMovement.y += playerMovement.vy;

        
        if (playerMovement.y + this.height > BOARD_HEIGHT) {
            playerMovement.y = BOARD_HEIGHT - this.height;
            playerMovement.vy = 0;
            
            
            
            
        }

        drawGameMap();
        this.x = playerMovement.x;
        this.y = playerMovement.y;
        
        if(spaceX < -200 ){
            spaceX = BOARD_WIDTH;
            this.spaceship = false ;
            console.log("reset") ;
            let y = Math.floor((Math.random() * BOARD_HEIGHT /2) + 1);
            let x = Math.floor((Math.random() * BOARD_WIDTH *5) + 1);
            spaceY = y ;
            spaceX = x;
        }
        spaceX += -5 ;
        console.log(spaceX);
        this.draw();
        requestAnimationFrame(this.animate.bind(this));
    } 
}
// GAME UX //
function HelthBar(){
    ctx.fillStyle = 'white';
    ctx.fillRect(2,7,220,28);
    ctx.fillStyle = 'red ';
    ctx.fillRect(10,10,PlayerHealth * 2,20)
}
function FuelBar(){
   
    ctx.fillStyle = 'white';
    ctx.fillRect(2,40,220,28);
    ctx.fillStyle = 'lightgreen';
    ctx.fillRect(10,44,Fuel * 2,20);
    ctx.fillStyle = 'white' ;

}
function updateGameUI() {
    

    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    HelthBar();
    FuelBar();
    
   
    //ctx.fillText(`Position: (${playerMovement.x.toFixed(2)}, ${playerMovement.y.toFixed(2)})`, 10, 90);
    //ctx.fillText(`Position: (${Fuelbox.x.toFixed(2)}, ${Fuelbox.y.toFixed(2)})`, 10, 120);
}

function gameLoop() {
    
    
    if(Fuel < 20){
        sndLowFuel.play();
    }
    updateGameUI();
    requestAnimationFrame(gameLoop);
}
// GAME UX //
let player = new Player(playerMovement.x, playerMovement.y, 255/2, 255/2 ,true ,isThrusting);
player.animate();

gameLoop();
//PLAYER //