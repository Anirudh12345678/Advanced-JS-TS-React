let name = {
  firstName: "Anirudh",
  lastName: "Sridhar",
};

// Normal call/apply/bind behaviour
let printname = function (hometown, state) {
  console.log(
    this.firstName + " " + this.lastName + " from " + hometown + " ," + state,
  );
};

let bindedFunc = printname.bind(name, "Chennai");
bindedFunc("TN");

Function.prototype.mybind = function (...args) {
  let obj = this; //The function youre actually trying to call
  let params = args.slice(1);
  return function (...args2) {
    obj.apply(args[0], [...params, ...args2]);
  };
};

let polyfillbind = printname.mybind(name, "Chennai");
polyfillbind("TN");
