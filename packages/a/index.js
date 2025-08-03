const b = require("b")


console.log("b", b)

const getUsers = async () => {
  const users = await b();
  console.log(users.map(user => user.login).join("\n"));
};

getUsers().catch(console.error);