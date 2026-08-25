/*Viết chương trình tạo 1 mảng 1 chiều gồm các phần tử là số nguyên có n phần tử, n do người dùng
nhập từ bàn phím, sau đó in mảng
*/

/*
function InputMang(n){
    let arr1 = [];
    for (let i = 0 ; i < n; i++){
        arr1[i] = Number(prompt(`Moi nhập vào phần tử thứ ${i+1}`));
        console.log(arr1[i]);
    }
    console.log(arr1);
}

let n = Number(
    prompt(`
    Nhập vào số phần tử của mảng.
    Lưu ý: n phải là số nguyên > 0
    `));
while (!Number.isInteger(n) || n <= 0){
    n = Number(prompt(`
        Bạn nhập sai giá trị. Vui lòng nhập lại 
        Lưu ý: n phải là số nguyên > 0
        `));
    }
InputMang(n);
*/

// cách 2
let M = [];
let n;
// check điều kiện đảm bảo n là số nguyên > 0
while(true){
    n = Number(
    prompt(`
    Nhập vào số phần tử của mảng.
    Lưu ý: n phải là số nguyên > 0
    `));
    // kiểm tra n
    if (Number.isInteger(n) && n > 0 ){
        // chỉ khi n là số nguyên > 0 thì thoát lặp
        break;
    }
}

// Duyệt mảng và gán giá trị cho mảng
for(let i =0; i<n; i++){
    let input = Number(prompt(` Mời nhập vào phần tử thứ ${i+1}`));
    M.push(input);
}
console.log(M);
