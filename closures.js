const createCounter = (x = 0) => {
  return {
    increment: () => ++x,
    value: x,
  };
};

const counter = createCounter();
counter.increment();
