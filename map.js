const users = [
  { firstName: "John", lastName: "Doe" },
  { firstName: "Jane", lastName: "Smith" },
  { firstName: "Emily", lastName: "Jones" },
];

const newArr = users.map((user) => `${user.firstName} - ${user.lastName}`)
console.log(newArr)


const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Tablet", price: 700 },
];

const newProducts = products.map((product) => `${product.name} - ${product.price}`)
console.log(newProducts)

const students = [
  { name: "Alice", grade: 85 },
  { name: "Bob", grade: 92 },
  { name: "Charlie", grade: 88 },
  { name: "David", grade: 74 },
];

const passingStudents = students.filter((student) => student.grade >=80)

console.log(passingStudents)