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