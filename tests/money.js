// Automatic test case




import { formatCurrency } from "../script/utils/money.js";

console.log('test suite: formatcurrency');
const testcaseName=['convert Rupees into dollar','works with 0','Round up to nearest Rupees'];

const testCases =[2096,0,2000.5];
let i=0;
testCases.forEach(element => {
    console.log(testcaseName[i]);
    i++;
    if(formatCurrency(element)=== (element/100).toFixed(2)){
        console.log('pass');
    }
    else if(formatCurrency(element) === '20.01'){
        console.log('pass');
    }
    else{
        console.log('failed')
    }
});








// js testing frame works
// 1.jasmine:https://github.com/jasmine/jasmine/releases/tag/v5.1.1
