const btn = document.getElementById("btn");
btn.addEventListener('click', () => {
  alert("whats up");
});
console.log('lets see how to resolve merge conflicts');
 
console.log("modify in sacchyam branch");

// Sample data
const data = {
    student1: { name: "John", school: "SVI", age: 15 },
    student2: { name: "Emma", school: "ABC", age: 16 },
    student3: { name: "Mike", school: "SVI", age: 14 },
    student4: { name: "Sarah", school: "XYZ", age: 15 },
    student5: { name: "Lisa", school: "SVI", age: 17 }
};

// Get all keys (names) where school is "SVI"
const result = Object.keys(data).filter(key => data[key].school === "SVI");

console.log(result); 
// Output: ['student1', 'student3', 'student5']

// Optional: Also get the actual objects
const resultWithObjects = Object.keys(data)
    .filter(key => data[key].school === "SVI")
    .map(key => ({ name: key, ...data[key] }));

console.log(resultWithObjects);
// Output: 
// [
//   { name: 'student1', name: 'John', school: 'SVI', age: 15 },
//   { name: 'student3', name: 'Mike', school: 'SVI', age: 14 },
//   { name: 'student5', name: 'Lisa', school: 'SVI', age: 17 }
// ]