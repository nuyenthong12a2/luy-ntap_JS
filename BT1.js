// Câu 1 : Sai -> Var có phạm vi là scope , i cũng là scope function or global => i=3 -> in giá trị 3 
for (let i = 0; i < 3; i++) {
    
    setTimeout(() => {
        console.log(i);
    }, 100);
}