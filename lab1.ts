interface User {
  name: string;
  age: number;
} 

function  fetchFormServer(): Promise<User> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: 'Alice', age: 30 });
    }, 1000);
  });
}

async function main () {
  const user = await fetchFormServer();
  console.log(user);
}
main(); 