const students = [
    { name: "Анна", age: 19, grade: 7, course: 2 },
    { name: "Диана", age: 17, grade: 8, course: 1 },
    { name: "Виктория", age: 21, grade: 5, course: 3 },
    { name: "Григорий", age: 18, grade: 9, course: 2 },
    { name: "Борис", age: 20, grade: 4, course: 3 },
    { name: "Евгений", age: 16, grade: 6, course: 1 },
]

// 1. Функция для проверки совершеннолетия
const adultStudents = students.filter(isAdult)
console.log(adultStudents)

function isAdult(student) {
    return student.age > 18// твой код
}

// 2. Функция для проверки отличника (8+)
const firstExcellent = students.find(isExcellent)
console.log(firstExcellent)

function isExcellent(student) {
    return student.grade > 8//твой код
}

// 3. Функция для проверки курса

const secondCourse = students.filter(isSecondCourse)
console.log(secondCourse)

const firstSecondCourse = students.find(isSecondCourse)
console.log(firstSecondCourse)

function isSecondCourse(student) {
    return student.course > 2
}





