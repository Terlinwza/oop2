export{};
let student: string[]=["Mark","Ton","Boy","Joy","Mimi"]
let mark: number[]=[12,45,67,12,87];
student.push("Jane");
mark.push(57);
for(let i=0; i<5; i++){
    console.log(`${student[i]} สอบได้ : ${mark[i]} คะแนน`);
}
student.pop();
student.forEach((name,index) =>{
    console.log(`นักเรียนคนที่ ${index+1}: ${name}`);
});