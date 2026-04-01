const person = {
  id: 1,
  name: "xyz",
  age: 24,
  salary: 25000,
  role: "Developer",
};

console.log(person);

console.log(person.age);

const prsn = {
  name: "abc",
  age: 24,
  greet: function () {
    console.log(this.name);
  },
};
prsn.greet();

function getFee(isMember) {
  return isMember ? "$2.00" : "$10.00";
}

console.log(getFee(true)); // Output: $2.00
console.log(getFee(false)); // Output: $10.00

const originalArray = ["Vikas", "Suresh", "Rajan", "Amit", "Raghu"];
const originalArray2 = ["Vikas", 101, 123, "abc", "xyz"];

const combinedArray = [
  ...originalArray,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  ...originalArray2,
  "strings",
  12,
];
console.log(combinedArray);

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Tablet", price: 700 },
];

const prodNames = products.map((products) => products.name);
const prodPrice = products.map((products) => products.price);
console.log(prodNames);
console.log(prodPrice);

const users = [
  { firstName: "John", lastName: "Doe", age: 24 },
  { firstName: "Jane", lastName: "Smith", age: 24 },
  { firstName: "Emily", lastName: "Jones", age: 24 },
];

const user = users.map((user) => {
  return `${user.firstName}, ${user.lastName}:${user.age}`;
});

console.log(user);



const filterProducts =  [
  {
    id: 1,
    name: "Laptop",
    price: 1000,
    category: "Electronics"
  },
  {
    id: 2,
    name: "Phone",
    price: 500,
    category: "Electronics"
  },
  {
    id: 3,
    name: "Tablet",
    price: 700,
    category: "gadgets"
  },
]

// const electronics =  filterProducts.filter((product) =>{
//   return product.category === "Electronics"
// })
// console.log(electronics)



const electronics = filterProducts.filter((product) =>{
  return product.category === "gadgets"
})



const Students = [
  {
    id: 1,
    name: "Alice",
    grade: 85,
    age: 18,
    city: "New York"
  },
  {
    id: 2,
    name: "Bob",
    grade: 92,
    age: 19,
    city: "Los Angeles"
  },
  {
    id: 3,
    name: "Charlie",
    grade: 88,
    age: 20,
    city: "Chicago"
  },
  {
    id: 4,
    name: "David",
    grade: 74,
    age: 17,
    city: "San Francisco"
  }
]

// Filtering students based on grade and city

const filteredStudents = Students.filter((student) =>{
  return student.grade >= 80 && student.city === "Chicago"
})

console.log(filteredStudents)
