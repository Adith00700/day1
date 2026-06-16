function add(a,b){
    console.log(a+b)
}
// ARROW FUNCTION
const add1 = (a,b) =>{
    console.log(a+b);
};
add(1,2)

// SPREAD OPERATOR
let arr1=[1,2,3];
let arr2=[...arr1,4,5,6];
console.log(arr2);