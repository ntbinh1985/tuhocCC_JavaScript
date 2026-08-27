/*
Bài tập js 33:
v 1. Viết chương trình tạo 1 mảng 1 chiều gồm các phần tử là số nguyên, có n phần tử ngẫu
nhiên, n do người dùng nhập từ bàn phím
v 2. Xuất các giá trị trong mảng
v 3. Đảo ngược mảng, và xuất mảng sau khi đảo ngược
/ 4. Sắp xếp mảng tăng dần
V 5. Tính tổng các phần tử trong mảng
6. Cho người dùng nhập 1 số bất kỳ, kiểm tra số đó có tồn tại trong mảng hay không, nếu có
xuất ra vị trí index của số đó trong mảng
*/
/*
Cách 1

//1.
let M = [];
let n;
while(true){
    n = Number(prompt(`
        Nhập vào số phần từ của mảng
        Lưu ý: n phải là số nguyên > 0
        `));
    if(Number.isInteger(n) && n >0){
        break;
    }
}
//2. Xuất các giá trị trong mảng
for (let i = 0; i < n; i++){
    let randomNumber = parseInt(Math.random()*100);
    M.push(randomNumber);
}
console.log("====== MẢNG BAN ĐẦU ======")
console.log(M);

//3. Đảo ngược mảng, và xuất mảng sau khi đảo ngược
console.log("====== ĐẢO NGƯỢC MẢNG ======")
console.log(M.reverse());

//4. sắp xếp mảng tăng dần
let sortedM = M.sort((a,b) => a -b);
console.log("====== MẢNG SAU KHI SẮP XẾP TĂNG ======")
console.log(sortedM);

//5. Tính tổng các phần tử trong mảng
let sum = 0;
for (let j = 0; j < M.length; j++){
    sum += M[j];
}
console.log(` Tổng các phần tử trong mảng là: ${sum}`);

//6. Cho người dùng nhập 1 số bất kỳ, kiểm tra số đó có tồn tại trong mảng hay không, nếu có
//xuất ra vị trí index của số đó trong mảng
let checkNumber = Number(prompt("Nhập số cần kiểm tra trong mảng"));
//let arrIndex;
let arrCheck = []
for (let k = 0 ; k < M.length; k++){
    if(M[k] === checkNumber){
        arrCheck.push(k);
    }
}
console.log(`Số ${checkNumber} xuất hiện tại vị trí index: ${arrCheck}`);
*/
// Cách 2.
//1. Tạo mảng ngẫu nhiên với n phần tử
function createRandomArray(n){
    let arr = [];
    for (let i = 0; i<n; i++){
        arr.push(Math.floor(Math.random() * 100));
    }
    return arr;
}

let n = Number(prompt("Nhập số phần tử của mảng"));
let randomArray = createRandomArray(n);

//2.Xuất các giá trị trong mảng
console.log ("====== Mảng ban đầu ======");
console.log(randomArray);
// in ra chuỗi dùng join
console.log("Mảng: " + randomArray.join(", "));

//3. Đảo ngược mảng, và xuất mảng sau khi đảo ngược
console.log("====== MẢNG SAU KHI ĐẢO NGƯỢC ======")
let reversedArray = randomArray.slice().reverse();
console.log(reversedArray);

//4. sắp xếp mảng tăng dần
function sortArray(arr){
    return arr.sort((a,b) => a-b);
}
console.log("====== MẢNG SAU KHI SẮP XẾP ======");
let sortedArray = sortArray([...randomArray]);
console.log(sortedArray);

//5. Tính tổng các phần tử trong mảng
function sum(arr){
    return arr.reduce((a,b) => a+b,0);
}
console.log("====== TỔNG CÁC PHẦN TỬ TRONG MẢNG ======");
let sumArr = sum(randomArray);
console.log("Tổng: " + sumArr);

//6. Cho người dùng nhập 1 số bất kỳ, kiểm tra số đó có tồn tại trong mảng hay không, nếu có
//xuất ra vị trí index của số đó trong mảng
// Nhập liệu
let numberSearch = Number(prompt("Nhập số cần kiểm tra"));
// dùng for để duyệt mảng theo index và kiểm tra
let indexArr = [];
for (let i = 0; i <randomArray.length; i++){
    if (numberSearch === randomArray[i]){
        indexArr.push(i);
    };
}

// Kiểm tra nếu mảng rỗng thì thong báo không có
if (indexArr.length === 0){
    console.log(`Không có số ${numberSearch} trong mảng`);
}else{
    console.log(`Số ${numberSearch} xuất hiện tại ví trí index `+ indexArr.join());
}