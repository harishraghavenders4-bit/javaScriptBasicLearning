let marks = 80;
let bonus = 5;

marks += bonus;
let grade;

if(marks >=90 && marks<=100){
    grade = "A";
}
else if(marks>=70 && marks<=89){
    grade="B";
}
else if(marks>=50 && marks<=69){
    grade="C";
}
else{
    grade = "F"
}

let result = marks>=50? "Pass":"fail";


switch(grade){
    case "A":
        remark ="Excellent";
        break;
    case "B":
        remark = "Good"
        break;
    case "C":
        remark = "Average";
        break;
    default:
        remark = "Needs Improvement";
        break;
}

console.log(marks);
console.log(grade);
console.log(result);
console.log(remark);

