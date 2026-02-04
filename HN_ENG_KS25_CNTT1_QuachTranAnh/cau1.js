let students = "Quý, Nam, Lan, Hùng, Nam";
let check;
let check2;
students.toString();
let stu =[];
stu.push(students);
stu.reverse();
console.log(stu);
//Reverse co lam thay doi mang
console.log(students);
check = students.indexOf("Lan");
for(let i =0;i<students.length;i++){
    if(check!=-1){
        console.log("Tên Lan tồn tại trong mảng");
        
    }else{
        console.log("Tên Lan không tồn tại trong mảng");
    }
}
check2 = students.indexOf("Nam")
for(let i=0;i<students.length;i++){
    if(check2 !=-1){
        console.log(`Vị trí tên Nam: ${check2}`);
        break;
    }else{
        console.log("Tên Nam không tồn tại trong mảng");
        
    }
}