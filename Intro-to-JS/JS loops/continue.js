console.log("\nSkip oly two");
for(let i=0;i<5;i++){
    if(i==2){
        continue;
    }
    console.log(i);
}

console.log("\nSkip until two");
for(let i=0;i<10;i++){
    if(i<=2){
        continue;
    }
    console.log(i);
}