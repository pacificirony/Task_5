let rectangle = {
    x1: 2,
    y1: 3,
    x2: 7,
    y2: 9,
    width: function(){
        return(this.x2-this.x1);
    },
    height: function(){
        return(this.y2-this.y1);
    },
    area: function(){
        return(this.width()*this.height());
    },
    perimeter: function(){
        return(this.width()*2 + this.height()*2);
    }
};

function dWidth(rectangleObj, dx){
    rectangleObj.x2+=dx;
}

function dHeight(rectangleObj, dy){
    rectangleObj.y2+=dy;
}

function dTwoDims(rectangleObj, dx, dy){
    rectangleObj.x2+=dx;
    rectangleObj.y2+=dy;
}

function moveX(rectangleObj, dx){
    rectangleObj.x1+=dx;
    rectangleObj.x2+=dx;
}

function moveY(rectangleObj, dy){
    rectangleObj.y1+=dy;
    rectangleObj.y2+=dy;
}

function moveXY(rectangleObj, dx, dy){
    rectangleObj.x1+=dx;
    rectangleObj.x2+=dx;
    rectangleObj.y1+=dy;
    rectangleObj.y2+=dy;
}

function checkPointPos(rectangleObj, px, py){
    if((px > rectangleObj.x1 && px < rectangleObj.x2)
    && (py > rectangleObj.y1 && py < rectangleObj.y2)){
        console.log("point inside rectangle");
    }
    else {
        console.log("point outside rectangle");
    }
}

checkPointPos(rectangle, 4, 5);