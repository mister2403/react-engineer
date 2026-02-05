console.log(false || "Default") // Default
console.log("" || "Fallback") // Fallback
console.log(null || "Backup") // Backup
console.log("First" || "Second") // First
console.log(0 || 42) // 42
console.log(undefined || "Value") // Value

// Цепочки операторов
console.log("" || 0 || "Found") // Found
console.log(false || null || "OK") // Ok
console.log(undefined || "" || 0 || "Final") // Final
console.log("Start" || false || "End") // Start