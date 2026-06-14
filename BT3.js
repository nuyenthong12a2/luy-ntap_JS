// Sai -> Cú pháp (...) sao chép nông . nếu object/arr có lồng với nhau , thì sao chép tham chiếu của oject/arr chứ k tạo ra mảng độc mới .

// C1 : Sử dụng SO

const state = {
    user:'Admin',
    privileges:['read','write']
};

const newState = {
    ...state,
    privileges:[...state.privileges,'delete']
};

console.log(newState);
console.log(state.privileges);

// C2 : Sử Object.assign ()

// const state = {user:'Admin',privileges:['read','write']};

// const newState = Object.assign({}, state, {
//   privileges: state.privileges.concat('delete') 
// });

// console.log(newState);