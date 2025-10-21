let a = {
    name: "Aysel",
    age: 30,

    setAge: function(newAge) {
        this.age = newAge;
    },

    getYearsBeforeRetirement: function() {
        let b = 65;
        let c = b - this.age;
        return c > 0 ? c : 0;
    }
};
console.log(a.name + " üçün pensiyaya qədər illər: " + a.getYearsBeforeRetirement());
a.setAge(60);
console.log(a.name + " üçün yeni pensiya müddəti: " + a.getYearsBeforeRetirement());
