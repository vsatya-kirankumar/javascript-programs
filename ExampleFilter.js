/* const member = { 
  name: "Jane", 
  address: { street: "101 Main St" }
};
const member2 = { ...member };
member.name = "Sarah";
member.address.street = "102 Main St";

console.log(member2); */

function addMember(name) {
  return { name, createdAt: Date.now() }
}

let obj1 = addMember("John");
let obj2 = addMember("Sarah");

obj1.friend = obj2;
obj2.friend = obj1;

obj1 = null;
obj2 = null;

console.log("obj1=",obj1);
console.log("obj2=",obj2);