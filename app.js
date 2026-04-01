//1. ['inactive', 'inactive', 'active', 'inactive'] -> Kamida bitta 'active' bor-yo‘qligini tekshiring.
const statuses = ["inactive", "inactive", "active", "inactive"];

const hasActive = statuses.some((status) => status === "active");

console.log(hasActive); // true
//====================================

// 2. [2, 5, 10, -3, 8] -> Barcha sonlar musbat (>0) ekanligini tekshiring.
const numbers = [2, 5, 10, -3, 8];
const allPositive = numbers.every((num) => num > 0);
console.log(allPositive);
//====================================

// 3. ['user@gmail.com', 'test@yahoo.com', 'admin@company.com'] -> '@company.com' bilan tugaydigan emailni toping.
const emails = ["user@gmail.com", "test@yahoo.com", "admin@company.com"];
const companyEmail = emails.find((email) => email.endsWith("@company.com"));
console.log(companyEmail);
//====================================

// 4. [1, [5, 10], [20, [50]], 3] -> flat qilib eng katta sonni toping.
const nestedNumbers = [1, [5, 10], [20, [50]], 3];
const maxNumber = Math.max(...nestedNumbers.flat(Infinity));
console.log(maxNumber);
//====================================

// 5. ['hello', 'worlds', 'javascript'] -> Barcha stringlar uzunligi 5 dan katta ekanligini tekshiring.
const strings = ["hello", "worlds", "javascript"];
const allLong = strings.every((str) => str.length > 5);
console.log(allLong);
//====================================

// 6. [120, 450, 30, 999, 200] -> Narxi 50 dan kichik product bor-yo‘qligini tekshiring.
const prices = [120, 450, 30, 999, 200];
const hasCheap = prices.some((price) => price < 50);
console.log(hasCheap);
//====================================

// 7. [5, 10, -2, 8, -1] -> Birinchi manfiy sonni toping.
const nums = [5, 10, -2, 8, -1];
const firstNegative = nums.find((num) => num < 0);
console.log(firstNegative);
//====================================

// 8. [2, [4, 6], [8, [10, 3]]] -> flat qilib toq son bor-yo‘qligini tekshiring.
const nestedNums = [2, [4, 6], [8, [10, 3]]];
const hasOdd = nestedNums.flat(Infinity).some((num) => num % 2 !== 0);
console.log(hasOdd);
//====================================

// 9. [2, 4, 6, 8, 10] -> Barcha sonlar juft ekanligini tekshiring.
const evenNumbers = [2, 4, 6, 8, 10];
const allEven = evenNumbers.every((num) => num % 2 === 0);
console.log(allEven);
//====================================

// 10. [10, 50, 99, 120, 30] -> 100 dan katta birinchi sonni toping.
const numbers10 = [10, 50, 99, 120, 30];
const firstOver100 = numbers10.find((num) => num > 100);
console.log(firstOver100);
//====================================

// Bonus: [1, [2, 3], [4, [5, 6, [7]]]] -> flat qilib barcha sonlar 0 dan katta ekanligini tekshiring va 5 dan katta birinchi sonni toping.
const bonus = [1, [2, 3], [4, [5, 6, [7]]]];
const flatBonus = bonus.flat(Infinity);
const allPositiveBonus = flatBonus.every((num) => num > 0);
const firstOver5Bonus = flatBonus.find((num) => num > 5);
console.log(allPositiveBonus);
console.log(firstOver5Bonus);
