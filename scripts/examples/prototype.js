function Student() {
    this.name = "Kiran",
    this.exp = "6"
};

Student.prototype.company = "HCL";

let student1 = new Student();
student1.exp = "5";

let student2 = new Student();
student2.exp = "15";

console.log(student1, student2);