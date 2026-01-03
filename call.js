const object = {
  name: "hari",
  age: 21,
  fn: function () {
    return () => [this.name, this.age];
  },
};

const f1 = object.fn;
f1; //[Function: fn]

f1(); //[Function (anonymous)]

object.fn()(); //[ "hari", 21 ]

f1()(); //TypeError: Cannot read properties of undefined (reading 'name')
