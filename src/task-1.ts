/*Задача 1. Типізація скалярних значень (файл task-1.ts)

У цьому фрагменті коду оголошені три змінні з різними типами значень: текст, число і булеве значення.

const name = "Alice";
const age = 30;
const isOnline = true;

console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
console.log(`Online: ${isOnline}`);
Завдання:
1.	Додай до кожної змінної явну типізацію.
2.	Переконайся, що TypeScript правильно визначає тип, і не видає помилку.
3.	Залиш назви змінних і їх значення без змін.
*/
/* ------------Рішення------------- */

const name: string = "Alice";
const age: number = 30;
const isOnline: boolean = true;

console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
console.log(`Online: ${isOnline}`);
