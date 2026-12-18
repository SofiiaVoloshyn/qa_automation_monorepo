// import {test, expect} from '@playwright/test';
// test('Promises demo', async ({}) => {
//     const delay = (ms) => new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('Готово');
//         }, ms);
//     })
// await delay(2000)
//     .then((result) => console.log(result))
//     .catch((error) => console.error(error))
//     .finally(() => console.log('Promise 1 completed'))
// console.log('продовжую виконання коду після виклику delay');
// })
// test('Promises practice', async ({page}) => {
//     const fetchUser = ( ) => new Promise((resolve) => {
//         setTimeout(() => resolve({name: 'John', id: 1}), 1000);
//     });
//     await fetchUser().then((user) => {
//         console.log(user);
//     }).catch((error) => console.log(error));
// })