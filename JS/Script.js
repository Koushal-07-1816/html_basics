

let studentname = "koushal";

let c1 = "95";
let c2 = "95";
let c3 = "95";

function Total(a,b,c){
    return a+b+c;
}
function avg(marks){
    return marks/3;
}
let marks=Total(c1,c2,c3);
document.write("Total :"+marks);
let avg = avg(marks);
document.write("Average ="+avg);