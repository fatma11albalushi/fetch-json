// Task 8: buildAndLoad (Medium)
// Use a helper to make an address with parameters.
//
// - buildUrl(base, params) is ready. It makes an address with query parameters from an object.
// - Make the address of API + "/todos" with the parameters { userId: 2, completed: true, _limit: 3 }.
// - Fetch it with fetch. Log the number of todos.
// - Log true or false: is completed true in every todo? Use every.
//
// Expected result:
// 3
// true

const API = "https://jsonplaceholder.typicode.com";

function buildUrl(base, params) {
  const pairs = Object.entries(params).map((pair) => pair[0] + "=" + pair[1]);//[[a,1],[b,2],...]

  return pairs.length === 0 ? base : base + "?" + pairs.join("&");
}

// your code

async function main(){
const url= buildUrl(API + "/todos",{
  useId:2,
  completed: true,
  _limit:3
});

const response = await fetch(url);
const todos = await response.json();

console.log(todos.length);
console.log(todos.every((todo)=>todo.completed === true));

}
main()