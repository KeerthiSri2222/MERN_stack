const employee = {
    name : "keerthi",
    basic : 3500,
    bonus:100,
    salary: function () {
        console.log(this.basic + this.bonus)//to access the properties of the same object we use this keyword
    }
}
employee.salary()