// status = 'pending'-> sai 
// Đối số truyền vào là undefined hoặc bỏ trống 
// If null -> 1 giá trị hợp lệ, 
// => status sẽ nhận giá trị là null thay vì giá trị mặc định 'peding'
function createOrderMessage(user, status = "pending", ...items) {
  
  const currentStatus = status ?? "pending";

  if (items.length > 0) {
    return `Khách hàng ${user} có đơn hàng ${currentStatus} gồm các món: ${items.join(', ')}.`;
  } else {

    return `Khách hàng ${user} có đơn hàng ${currentStatus} nhưng giỏ hàng trống.`;
  }
}