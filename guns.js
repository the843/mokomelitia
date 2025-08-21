const sprFolder = "./assets/";
const sprGun = (sprFolder + "gun.png");
const gun = new Image();
gun.src = sprGun;


export class Gun {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 60;
        this.height = 40;
    }

    init(){
        this.x = 100;
        this.y = 100;
        this.width = 60;
        this.height = 40;
        
    }

    draw(ctx ,mouseX ,mouseY) {
        let dx = mouseX - this.x;
        let dy = mouseY - this.y;
        let angle = Math.atan2(dy, dx); 

        ctx.save(); 

        
        ctx.translate(this.x + 40, this.y);


        ctx.rotate(angle );

        ctx.drawImage(gun, -this.width/2, -this.height/2, 50, 40);

        ctx.restore(); 
    }
    Aim(ctx, mouseX, mouseY) {
        
        ctx.fillRect(mouseX , mouseY, 10, 10);
        console.log("💥 بانغ! رصاصة خرجات");
    }

}
