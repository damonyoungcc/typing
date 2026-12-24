class Demo {
  constructor(name) {
    this.name = name;
  }

  func() {
    console.log(this.name);
  }
}
const demo = new Demo("demo");
for (const key in demo) {
  console.log(key);
}



// class 的底层还是函数原型链
// 自己有就用自己的，没有，就顺着原型链往上找
console.log(demo.name)
console.log(typeof Demo)  // function

// new 出来的对象身上有一条暗线（__proto__）
console.log(demo.__proto__ === Demo.prototype)
console.log(demo.func === Demo.prototype.func) // true
console.log(demo.name === Demo.prototype.name)  // false
console.log(Object.hasOwn(demo, "func"))  // false
console.log(Object.hasOwn(demo, "name"))  // true

// TODO
// Object.hasOwn
//  js 的几个for循环
// Object.keys