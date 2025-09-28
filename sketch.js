class Animal {
  // special function that takes incoming parameters
  constructor(br = "human", name = "Nobody", lang = "silence") {
    // personal properties
    this.breed = br;
    this.name = name;
    this.language = lang;
  }

  // personal function
  talk() {
    print(this.language);
  }

  // expression
  expressYourself() {
    print(
      "hello, my name is " +
        this.name +
        " and I am a " +
        this.breed +
        " and I speak " +
        this.language
    );
  }
}

function setup() {
  createCanvas(400, 400);
  background(220);

  // create Horse
  let horse = new Animal("horse" , "deshna" , "neigh neigh");
  horse.expressYourself();
}
