let orders = ["Đơn hàng A","Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenus = [1500, 2800, 1200, -500, 3200];

const newArrayOrder = (listOreder,listRevenus) =>{
    
    let orderRepord = listOreder.map((item,index) => {
        return item + " mang về " + listRevenus[index] + " USD "
    });
    console.log(orderRepord);
    
}
const orderRepord = newArrayOrder(orders,revenus);