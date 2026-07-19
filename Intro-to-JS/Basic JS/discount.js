const totalAmount = 5000;

if (totalAmount>=5000){
    const discount =30;
    const discountAmount = totalAmount/100*discount;
    const payment = totalAmount-discountAmount;
    console.log(payment);
}else if(totalAmount>=3000){
    const discount =20;
    const discountAmount = totalAmount/100*discount;
    const payment = totalAmount-discountAmount;
    console.log("please pay", payment);
}else if (totalAmount>=1500){
    const discount =5;
    const discountAmount = totalAmount/100*discount;
    const payment = totalAmount-discountAmount;
    console.log("please pay", payment);
}else {
    const payment = totalAmount;
    console.log("please pay", payment);
}