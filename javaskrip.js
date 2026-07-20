// array => massiv
const mexmonlar = ['Ali', 'Vali', 'Soli', 'Guli', 'Diyor', 'Sardor', 'Shahzod', 'Jasur', 'Aziz', 'Zafar', 12, 88];
console.log(mexmonlar[8]); // massivning 8-indeksidagi elementni konsolga chiqarish
mexmonlar[0] = 'Max'; // massivning 0-indeksidagi elementni o'zgartirish
console.log(mexmonlar); // massivning 0-indeksidagi elementni konsolga  o‘zgarib chiqarish
 //proporty => xususiyat
 const indeks_soni = mexmonlar.length; // massivning uzunligini olish
console.log(indeks_soni); // massivning uzunligini konsolga chiqarish
const numerlar = [1, 2, 3, 42, 5, 6, 77, 8, 9, 10];
 let m = [numerlar, mexmonlar];
mexmonlar.pop(); // massivdan element o'chirish
console.log(mexmonlar); // massivdan element o'chirib konsolga chiqarish
console.log(m)