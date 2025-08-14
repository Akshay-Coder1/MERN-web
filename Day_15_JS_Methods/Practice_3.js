let num = [['x', null, '0'], [null, 'x', null], ['0', null, 'x']];
console.log(num);

num[0][1] = '0';
console.log(num);
// console.log(num[0].splice(1, 1, '0'));
// console.log(num);
// console.log(num[1].splice(0, 1, '0'));
// console.log(num[1].splice(2, 1, '0'));
// console.log(num[2].splice(1, 1, '0'));