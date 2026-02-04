// // let student = {
// //   name: "Ali",
// //   age: 20,
// //   greet: function () {
// //     console.log("Hello");
// //   }
// // };
// // student.greet(); 

// // let p1 = Promise.resolve(10);
// // let p2 = Promise.resolve(20);
// // let p3 = Promise.resolve(30);

// // Promise.all([p1, p2, p3])
// //   .then(result => {
// //     console.log(result);
// //   })
// //   .catch(error => {
// //     console.log(error);
// //   });

// function getUser() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("User loaded");
//     }, 1000);
//   });
// }

// function getOrders() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Orders loaded");
//     }, 1500);
//   });
// }

// function getCart() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Cart loaded");
//     }, 500);
//   });
// }

// Promise.all([getUser(), getOrders(), getCart()])
//   .then(results => {
//     console.log(results);
//   })
//   .catch(error => {
//     console.log("Error:", error);
//   })
//   .finally(() => {
//     console.log("Loading finished");
//   });

// let myPromise= new Promise ((resolve,reject) => {
//     let success = true;
    
//     if (success) {
//       resolve("resolve");
//     }else{
//       reject("reject");
//     }
    
// });
   
//     myPromise
//     .then(result => {
//         console.log(result);
//     })
//     .catch(error => {
//         console.log(error);
//     });

// function memoAdd() {
//   let cache = {};

//   return function(n) {
//     if (cache[n]) {
//       return cache[n];
//     }

//     cache[n] = n + 10;
//     return cache[n];
//   };
// }

// const add = memoAdd();

// console.log(add(5)); // 15
// add(5); // 15 (cache ല്‍ നിന്ന്





// async function hello(){
//     return "hi";
// }

// hello()
// .then(result => {
//     console.log(result)
// }
// );
 
// //  generator
// function* gen() {
// yield 1;
// yield 2;
// }
// const b = gen();
// console.log(b.next().value);
// console.log(b.next().value);


// // currying
//   function add(a) {
//   return function(b) {
//   return a + b;
//   };
//   }
// console.log(add(2)(3));


// loop
// let str = "hello";
// let reversed = "";

// for (let i = str.length - 1; i >= 0; i--) {
//   reversed = reversed + str[i];
// }

// console.log(reversed);

// function add(a){
// return function (b) {
//     return a + b ;
// };
// }
// console.log(add(2)(3));

// function greet(callback) {
// console.log("hello");
// callback();
// }
// function sayHello(){
// console.log("say it");
// }
// greet(sayHello);



// function greet(callback) {
//     console.log("hello")
//     callback();
// }
// function sayHello() {
//     console.log("hy");
// }

// greet(sayHello);

let obj1 = {
  name: "Asha",
  address: {
    city: "Kochi"
  }
};

let obj2 = { ...obj1 }; // shallow copy

obj2.name = "Rani";
obj2.address.city = "Trivandrum";

console.log(obj1.name);          // Asha
console.log(obj1.address.city);  // Trivandrum ❌
try {
  let x = y + 10; // y is not defined
  console.log(x);
} catch (err) {
  console.log("Error occurred");
}