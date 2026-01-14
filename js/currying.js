// Currying using bind();

let multiply = function (x, y) {
  console.log(x * y);
};

let multiplyByTwo = multiply.bind(this, 2);
multiplyByTwo(24);

let multiplyByThree = multiply.bind(this, 3);
multiplyByThree(24);

// By Closures

let multiplyClosure = function (x) {
  return (y) => {
    console.log(x * y);
  };
};

let multByTwo = multiplyClosure(2);
multByTwo(24);

let multByThree = multiplyClosure(3);
multByThree(24);
