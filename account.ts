export{};
let status:string = "ปกติ";
let payment : number= 10000;
console.log(`สถานะ: ${status}`);
console.log(`ยอดเงินที่ใช้จ่าย: ${payment} บาท`);

if(status === "ปกติ" && payment > 5000 ){
    console.log("ท่านได้เลื่อนเป็นบัตรทอง")
}else if(status !== "ปกติ" && payment <= 5000){
    console.log("ท่านได้รับการเพิ่มวงเงิน")
}else{
    console.log("บัตรมีปัญหาโว้ยยยย ไปหาเจ้าหน้าที่ด่วนนนนน")
}