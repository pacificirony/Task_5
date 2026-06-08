let car = {
    brand: "Toyota",
    model: "Corolla",
    prouctionYear: 2010,
    avgSpeed: 70,
    timeCount: function(dist){
        let time = Math.round(dist/this.avgSpeed * 100)/100;
        if (time >= 4){
            time+= Math.floor(time/4);
        }
        return time;
    }
}

//console.log(car);
//console.log(car.timeCount(500));