function Greet(name, age){
    this.name = name;
    this.age = age;
}

function Car(make, model){
    this.make = make;
    this.model = model;
}

let myCar = new Car("toyotta", "canny");
console.log(myCar);

function Tea(type){
    this.type = type;
    this.describe = function(){
        console.log(`This is a cup of ${this.type}`);
    }
};
let obj = new Tea("masala chai");
obj.describe();