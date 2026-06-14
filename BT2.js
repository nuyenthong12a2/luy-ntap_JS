// Câu 2 : Sai -> PT : Map duyệt qua mảng cũ thành mảng mới -> trả về mảng mới cùng độ dài với ban đầu .
//  if bên trong map() thì nó trả về những phần tử không thỏa mãn
//  điều kiện undefined => giá trị rác 

const users = [
    {
        id:1,
        role:'admin',
        active:true
    },
    {
        id:2,
        role:'user',
        active:false
    },
    {
        id:3,
        role:'admin',
        active:true
    },

]

// C1 . Sử pt filter và map 
const adminIds = users
  .filter(user => user.role === 'admin' && user.active === true)
  .map(user => user.id);

console.log(adminIds); 

// C2 : Sử dụng pt reduce

// const adminIds = users.reduce((acc,user)=>{
//     if(user.role === 'admin' && user.active === true){
//         acc.push(user.id);
//     }
//     return acc;
// },[]);

