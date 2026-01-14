const getData = function (query) {
  console.log("Asked " + query);
};

// DEBOUNCING
let debounce = function (func, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(args); // or can be fn.apply(this, args);
    }, delay);
  };
};

const handlerFunc = debounce(getData, 500);

input.addEventListener("keyup", (e) => {
  handlerFunc(e.target.value);
});

// THROTTLING

function throttle(fn, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

function onScroll() {
  console.log("Scroll handler fired:", Date.now());
}

const throttledScroll = throttle(onScroll, 300);

window.addEventListener("scroll", throttledScroll);
