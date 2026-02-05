function getUserName(user) {
    return user.name || "Гость"
}

// Тесты: Оператор || как раз и срабатывает, когда user.name — undefined, null или пустое значение.
console.log(getUserName({ name: "Анна" })) // "Анна"
console.log(getUserName({})) // "Гость"
console.log(getUserName({ name: "" })) // "Гость"