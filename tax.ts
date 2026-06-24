let income :number =15000 ;
console.log(`Income: ${income}`);

let yincome: number = income * 12;
console.log(`รายได้ต่อปี: ${yincome} บาท`)

let rate: number;
if (yincome <100000 ){
    rate = 0.05;
}else if (yincome <200000 ){
    rate = 0.07;
}else if (yincome <500000 ) {
    rate = 0.12;
}else {
    rate=0.12;
}
console.log("อัตราภาษี: %f %",rate.toFixed(2));
let tax: number = yincome * rate /100 ;
console.log(`ภาษีที่ต้องชำระ: ${tax.toFixed(2)} บาท `);
