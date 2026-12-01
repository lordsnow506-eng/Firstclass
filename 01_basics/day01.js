const accountId = 142323
let accountEmail = "deepak@gmail.com"
var accountPassWord = "12342"
accountCity = "Jaipur"
let accountState;

// accountId = 2 not allowed

accountEmail = "hc@hc.com"
accountPassword = "21212121"
accountCity = "Bengaluru"

console.log(accountId);

/*
prefer not to use var because of issue in scope and funtional scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])