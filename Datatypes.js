//Number
console.log("---number data type")
let a = 10;
console.log(a)
console.log(typeof (a));

//String
console.log("String data type---")
let str = "universal informatics"
let str1 = "U"
console.log(str);
console.log(str1);
console.log(typeof str);
console.log(typeof str1);

//Boolean 
console.log("Boolean data type--");
let bool = true;
console.log(bool);
console.log(typeof bool);

//Undefined
console.log("Undefined data type----");
let undef;
console.log(undef);
console.log(typeof undef);

//Null;
console.log("Null data type")
let n = null
console.log(n);
console.log(typeof n);

//Symbol;
console.log("Symbol data type--");
let sym = Symbol("Abcd")
console.log(sym)
console.log(typeof sym);

//BigInt
console.log("BigInt data type---")
let BigValue = 122232576732717253225752388n;
console.log(BigValue);
console.log(typeof BigValue);

//Object data types
console.log("Object data type---")
let uInfo = {
    userName: "Gokul sharma",
    Address: "Scheme number 78.vijay nagar",
    Age: 45,
    Mobile: 8348372322
}
console.log(uInfo)
console.log(uInfo.Address)
console.log(uInfo.Mobile)
console.log(uInfo.userName)

//Array type object
console.log("Array object data type--");
let arr = ["ankit", "indore", "bhanwarkua", "software developer", 65, true]
console.log(arr);
console.log(typeof arr);
console.log(arr[0])
console.log(arr[5])
console.log(arr[3])
console.log(arr[2])

//Functions
console.log("function object data type");
let add = (a, b) => {
    return a + b;
}
function msg(str) {
    return "Hello" + str;
}
console.log(add(10, 20))
console.log(typeof add(10, 20))

console.log(msg("Ram"))
console.log(typeof msg("Ram"));

//Date data type
console.log("Date data type---")
let d = new Date
console.log(d);
console.log(d.getDate());
console.log(d.getDay())
console.log(d.getFullYear())
console.log(d.getMinutes())
console.log(typeof d);

//Regexpression data type
console.log("Regexpression data type-");
let regex = /^[0-9A-Za-z\s]+$/
console.log(regex)
console.log(typeof regex);


