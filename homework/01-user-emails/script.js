// Task 1: userEmails (Easy)
// Make a list of emails from the users.
//
// - Fetch API + "/users".
// - Log the number of users.
// - Use map to get the emails and slice(0, 3) to take the first three. Log them as one text with join(", ").
//
// Expected result:
// 10
// Sincere@april.biz, Shanna@melissa.tv, Nathan@yesenia.net

const API = "https://jsonplaceholder.typicode.com";

// your code
async function  getUser(){
    const response= await fetch (API + "/users");
    const users = await response.json();

    console.log(users.length);
    const emails= users.map((user)=>user.email);
    console.log(emails.slice(0,3).join(", "));
}
getUser()