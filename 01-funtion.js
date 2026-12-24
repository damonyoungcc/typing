function Demo1(name) {
  if (!new.target) {
    throw new TypeError(
      `Class constructor Demo1 cannot be invoked without 'new'`,
    );
  }
  this.name = name;
}

// Object.defineProperty 后面三个属性不写，默认后面三个是false
Object.defineProperty(Demo1.prototype, "func", {
  value: function () {
    if(new.target) {
      throw new TypeError('Demo1.prototype.func is not a constructor')
    }
    console.log(this.name);
  },
  writable: true,  // 能改
  configurable: true, // 能删
  enumerable: false, // 遍历不到
});

const demo1 = new Demo1("demo1");
for (const key in demo1) {
  console.log(key);
}
demo1.func();
new demo1.func();
