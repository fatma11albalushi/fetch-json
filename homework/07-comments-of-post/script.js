// Task 7: commentsOfPost (Medium)
// Load a nested address and read the data.
//
// - Fetch API + "/posts/1/comments". This address gives the comments of post 1.
// - Log the number of comments.
// - Log the email of the first comment.
//
// Expected result:
// 5
// Eliseo@gardner.biz

const API = "https://jsonplaceholder.typicode.com";

// your code
async function getPost(){
    const response =  await fetch (API + "/posts/1/comments");
    const posts = await response.json()

    console.log(posts.length);
    console.log(posts[0].email);
}
getPost()