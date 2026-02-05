const persons = [
    { name: "dmitry", age: 37 },
    { name: "john", age: 17 },
    { name: "rita", age: 18 },
]

const adults = persons.filter(predicate)
console.log(adults)

function predicate(person, index, array) {
    return person.age >= 18
}

function predicate2(person, index, array) {
    return person.age < 18
}