export class Gameobject {
    constructor(config) {
        this.x = config.playerMovement.x;
        this.y = config.y;
        this.width = config.width; 
        this.height = config.height;
        this.playerImage = config.playerImage ;
    }
    
    

    draw() { 
        
         
         let playerImage = this.playerFalling ? images.playerFlying : images.playerFalling;
         ctx.drawImage(this.playerImage, this.x, this.y, this.width, this.height);
         
         
         
    


    } 

    
}