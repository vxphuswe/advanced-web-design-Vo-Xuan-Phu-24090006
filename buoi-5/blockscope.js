// ============================================================
// Demo Block Scope (phạm vi khối) với let
// Chạy bằng lệnh: node blockscope.js
// ============================================================

let a = 5; // Biến toàn cục: dùng được ở mọi nơi

function ham1() {
    let a1 = 20; // Chỉ dùng được trong ham1
    console.log("ham1 - a:", a);   // ĐƯỢC: 5
    console.log("ham1 - a1:", a1); // ĐƯỢC: 20
}

function ham2() {
    let a2 = 30; // Dùng được trong ham2 và khối con bên trong
    console.log("ham2 - a:", a);   // ĐƯỢC: 5
    console.log("ham2 - a2:", a2); // ĐƯỢC: 30

    {
        let a21 = 35; // Chỉ dùng được trong khối con { } này
        console.log("khối con - a:", a);     // ĐƯỢC: 5
        console.log("khối con - a2:", a2);   // ĐƯỢC: 30 (biến của khối cha)
        console.log("khối con - a21:", a21); // ĐƯỢC: 35
    }

    // LỖI nếu bỏ dấu // bên dưới: ReferenceError: a21 is not defined
    // console.log(a21);
}

function main() {
    let a3 = 40; // Chỉ dùng được trong main
    console.log("main - a:", a);   // ĐƯỢC: 5
    console.log("main - a3:", a3); // ĐƯỢC: 40
}

ham1();
ham2();
main();

console.log("ngoài - a:", a); // ĐƯỢC: 5
// LỖI nếu gọi a1, a2, a21, a3 ở ngoài các hàm: ReferenceError
