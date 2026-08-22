// Part 1: Coding Challenges from Scratch


//Module A: Creating and Consuming Promises

// Question 1: The Server Verification Latency Simulator


// function  verifyUserCredentials(username, password){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(username==="admin" &&password==="secret123"){
//                 resolve("🔓 Access granted successfully.")
//             }else{
//                 reject("❌ Security violation: Invalid credentials.")
//             }
//         },1500)
//     })
//     .then((message)=>{
//         console.log(message)
//     })
//     .catch((err)=>{
//         console.log(err)
//     })
// }
// verifyUserCredentials('admin','secret125')


// Question 2: Secure Electronic Payment Gateway

// function executeSecureGatewayCall(transactionAmount) {
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(transactionAmount>0){
//                 resolve(`TXN-${Math.floor(Math.random() * 100000)}`)
//             }else{
//                 reject("Transaction failed: Null value detected.")
//             }
//         },1000)
//     })
//     .then((data)=>{
//         console.log(data)
//     })
//     .catch((err)=>{
//         console.log(err)
//     })
//     .finally(()=>{
//         console.log("Transaction processing completed.")
//     })
// }
// executeSecureGatewayCall(100)



// Module B: Promise Chaining Mechanics



// Question 3: Multi-Stage Document Metadata Pipeline

// fetch('https://jsonplaceholder.typicode.com/posts/1')
// .then((response)=>{
//     if(!response.ok){
//         throw new Error('network responsse is not ok')
//     }
//     return response.json();
// })
// .then((post)=>{
//     console.log(`title:${post.title}`)
//     return post.userId;
// })
// .then((userId)=>{
//     console.log(`Associated User Account: ${userId}`)
// })
// .catch((err)=>{
//     console.error('Error:', err)
// })


// Question 4: Sequential Dependent API Requests

// fetch('https://jsonplaceholder.typicode.com/users/2')
// .then((response)=>{
//     if(!response.ok){
//         throw new Error('error')
//     }
//     return response.json();
// })
// .then((user)=>{
//     console.log(' account name:',user.name)
//     return fetch(`https://jsonplaceholder.typicode.com/todos?userId=${user.id}`)
// })
// .then((response)=>response.json())
// .then((todos)=>{
//     console.log('associated todos:',todos.length)
// })
// .catch((err)=>{
//     console.error('Error:', err)
//})


// Module C: Async / Await Engine Interactivity


// Question 5: Isolated Dashboard Loader Profile

// async function loadUserDashboardProfile() {
//   try {
//     const response = await fetch(
//       "https://jsonplaceholder.typicode.com/users/4"
//     );

//     const user = await response.json();

//     console.log(`Name: ${user.name}`);
//     console.log(`City: ${user.address.city}`);
//     console.log(`Company Division: ${user.company.name}`);
//   } catch (error) {
//     console.error("Failed to load user dashboard profile:", error);
//   }
// }

// loadUserDashboardProfile();

// Question 6: Complex Task Data Aggregation Engine

// async function  compileSystemMetrics(){
//     const data=await fetch('https://jsonplaceholder.typicode.com/todos');
//     const todos=await data.json();
//     const completedTodos=todos.filter((t)=>t.completed===true);
//     console.log(`Total completed todos: ${completedTodos.length}`);
//     const incompleteTodos=todos.filter((t)=>t.completed===false);
//     console.log(` System Health Check -> Incomplete Workload Remaining: ${incompleteTodos.length} elements.`)
// }
// compileSystemMetrics();


