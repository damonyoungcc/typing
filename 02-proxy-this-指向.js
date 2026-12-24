const obj = {
  flag: "John",
  func: function () {
    console.log("this 是 p 吗？", this === p);
    console.log("this 是 obj 吗？", this === obj);
    console.log(this);
    console.log(this.flag);
  },
};

const p = new Proxy(obj, {});
p.func(); // this 指向 Proxy

console.log("-----------------------");

obj.func(); // this 指向 obj

// TODO
// Proxy
// Reflect

//------------------------this --------------------------
// this 不管写在哪里，只看它怎么被调用
console.log("-------------------this---------------------------");

function say() {
  console.log([...arguments]);
  console.log(this.flag);
}

const a = { flag: "a", say: say };
const b = { flag: "b", say: say };

a.say();
b.say();
say(); //直接调用是 undefined

console.log("-------------------call apply---------------------------");

// call apply bind 手动指定
say.call(a, 1, 2, 3); // "a"，立即执行，参数逐个传
say.apply(a, [1, 2]); // "a"，立即执行，参数用数组传
const bound = say.bind(a); // 不执行，返回一个绑死 this 的新函数
bound(); //  "a"
bound.call(b); // 还是 "a"，绑死后 call 改不了

//
console.log("-------------------This 丢失---------------------------");
function say1() {
  console.log(this.flag);
}
const a1 = { flag: "a1", say: say1 };
const fn = a1.say; // 只拿走了函数，没有带上 a
fn()

setTimeout(a1.say, 100)
setTimeout(() => a1.say(), 100);   // 执行时仍然是 a.say()
setTimeout(a1.say.bind(a1), 100);   // 提前绑死

console.log("-------------------箭头函数---------------------------");
// 箭头函数：没有自己的 this
// 它用的是定义时外层的 this，之后怎么调用都改不了，call 和 bind 也没用
const obj1 = {
  flag: "obj",
  arrow: () => {
    console.log(this.flag);
  },
};

// obj1.arrow(); //undefined
