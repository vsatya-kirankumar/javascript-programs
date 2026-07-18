/* const emp1 = {
    firstName: "Kiran",
    lastName: "Kumar"
};
const emp2 = {
    firstName: "lakshmi",
    lastName: "Swathi"
};

function invite(msg1, msg2) {
    console.log(msg1 + " " + this.firstName + " " + this.lastName + ", " + msg2);
}

//let inviteEmp1 = invite.bind(emp1);
//inviteEmp1("Hello", "How are you?", "What Can I help you");

invite.apply(emp2, ["Hello", "How are you?", "What Can I help you"]);
invite.call(emp1,"Hello", "How are you?", "What Can I help you");
let inviteEmp1 = invite.bind(emp1,"Hello", "How do you do?");
inviteEmp1(); */

add();

function add () {

}

// const add = () => {};