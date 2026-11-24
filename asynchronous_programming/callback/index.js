function getUser(callback) {
  callback({ id: 1, name: "Ram" });
}
function getOrders(userId, callback) {
  let orders =[{ userId, id: 101, item: "Laptop" },
  { userId, id: 102, item: "Mouse" }];
  callback(orders);
}
function getOrderDetails(orderId, callback) {
  callback({ id: orderId, price: 1000,color:"silver" });
}
// callback hell
getUser((userData)=>{
  console.log(userData,"userData");
  getOrders(userData.id,(orders)=>{
      console.log(orders,"orders");
      getOrderDetails(orders[0].id,(details)=>{
        console.log(details,"details")
      })
  })
})


// function getUserData(userData){
//   console.log(userData,"userdata")
// }
// getUserData({id:1,u_name:"sarita"})


// function getOrders(userId, callback) {
//   callback([{ userId, id: 101, item: "Laptop" },{ userId, id: 102, item: "Mouse" }]);
// }
// function getOrderDetails(orderId, callback) {
//   callback({ id: orderId, price: 1000,color:"silver" });
// }


// callback hell
// getUser((user) => { //get user data 
//   console.log(user, "user data=>>");
//   getOrders(user.id, (products) => { //get ordered products of that user
//     console.log(products, "productsproducts");
//     getOrderDetails(products[0]?.id,(orderDetail)=>{ //get order detail
//       console.log(orderDetail,"orderDetail")
//     })
//   });
// });

// callback hell
// getUser(function (user) {
//   console.log(user, "userData");
//   getOrders(user.id, function (orders) {
//     console.log(orders, "orders");
//     getOrderDetails(orders[0].id, function (detail) {
//       console.log(detail, "detail");
//     });
//   });
// });
