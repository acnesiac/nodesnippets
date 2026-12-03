const missing = function (params) {
    let arr = [5,4,3,2,7];
    let max = Math.max(...arr);
    let arrres = [];

    for (let index = 0; index < max; index++) {
        const element = arr[index];
        console.log(element);
        if (element == undefined ){
            console.log('----'+index);
            arrres.push(index );
        }
    }

    console.log(arrres);

}
missing();
