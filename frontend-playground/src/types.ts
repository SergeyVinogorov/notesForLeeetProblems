// function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
//     return obj[key];
// }
// // Реализуй MyPick
// type MyPick<T, K extends keyof T> = {
//     [P in K]: T[P];
// }

// interface User {
//     id: number;
//     name: string;
//     email: string;
//     active: boolean;
// }

// type MyExclude<T, K> = T extends K ? never : T;

// Реализуй без встроенного Omit
// type MyOmit<T, K extends keyof T> = {
//     [P in MyExclude<keyof T, K>]: T[P];
// };
// type MyOmit<T, K extends keyof T> = {
//     [P in keyof T extends K ? never : keyof T]: T[P];
// };

// type PublicUser = MyOmit<User, 'email' | 'active'>;

// Ожидаемый результат:
// {
//   id: number;
//   name: string;
// }

// const user: PublicUser = {
//     id: 1,
//     name: 'Alex'
// };
