const students = [
    { name: "Анна", age: 19, grade: 7, course: 2 },
    { name: "Диана", age: 17, grade: 8, course: 1 },
    { name: "Виктория", age: 21, grade: 5, course: 3 },
    { name: "Григорий", age: 18, grade: 9, course: 2 },
    { name: "Борис", age: 20, grade: 4, course: 3 },
    { name: "Евгений", age: 16, grade: 6, course: 1 },
]

// Найди студента по имени 'Виктория'
const victoria = students.find((student) => {
    return student.name === "Виктория"
})
console.log(victoria)

// Найди первого студента с оценкой 8+
const firstExcellent = students.find((student) => {
    return student.grade > 8
})
console.log(firstExcellent)

// Попытайся найти студента младше 16 лет
const tooYoung = students.find((student) => {
    return student.age < 16
})
console.log(tooYoung) // должно быть undefined

