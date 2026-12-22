var counts = function (){
    var words = ['a','a','b'];
    var hash = {};

    words.forEach( function (key,index){
        if (hash[key] == undefined ){
            hash[key] = 1;
        }else{
            ++hash[key];
        }
    } );
        
    let mx = 0;
    for (var key in hash){
        console.log(key + " : " + hash[key]);
        if (hash[key] > mx)     {
            mx = hash[key];
        }
    }
    console.log("Max value is : " + mx);

}
counts();


module.exports = counts;
