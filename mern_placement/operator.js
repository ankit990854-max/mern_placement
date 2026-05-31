//Unary operators(++.--)
//---javascript operators---

//javascript operators are essential components that help in manipulating and comparing values.Here's an overview;

//==>Arithmetic operators
//==> Addition (+): Adds the values.

// Let sum=5+3;//8

//=>substraction (-): Substracts one value from another.
//let difference =10-4; //6

//=>Multiplication (*): Multiplies  two values.

//-> let product=6*7;//42

//=>Division (/): Divides one value by another.

//-> Let quotient =20/4;//5

//=>Modulus (%): Returns the remaimder of a division.

//->Let remainder=10%3;//1

//=>Exponentiation (**):Raises the first value to the power of the second value.

//let power =2**3//8;

//==>comparison operators

//=> Equal(==): Checks if two values are equal (type coercion).

//->5=="5";//true;

//Strict equal(===): checks if two values are equal (no type coercion).

//-> 5==="5"// false

//=>Not Equal(!=):checks if two values are not equal (type coercion).

//->5 !="5";//false

//=> Strict not equal (!==): checks if two value are not equal (no type coercion).

//->5!=="5";//true

//=>Greater than(>): checks if the left value is greater than the right value.

//->10>3;//true

//=>Less than (<): checks if the value is less than the right value.

//->3<10;// true

//=>Greater Than or Equal(>=): checks if the left value is greater than or equal than or equal to the right value.

//->10>=10; //true;

//=>Less than or Equal(<=): Checks if the left value is less than or equal to the right value.

//->5<=6; //true;

//==>Assignment operators.......
//=>Assignment (=): Assigns a value to a variable.

//->Let x=10;

//=>Addition Assignment(+=): Adds to a variable.

//-> x+=5; // x is now  15 (x=x+5)

//=>Subtraction Assignment(-=): Substrats a value from a variable.

//-> x-=3; //x is now 7

//=> Multiplication Assignment(*=): Multiplies a variable by a value.

//->x *=2; // x is now 20

//=> Division Assignment(/=): Divides a variable by a value.

//->x/5; //x is  now 4

//=>Modulus Assignment(%=): Applies modulus operation and assigns the result to a variable.

//->x %=2; //x is now 1

//=>Bitwise operators
//-> Bitwise AND(&);
//-> Bitwise OR(|);
//-> Bitwise XOR(^):
//-> Bitwise NOT(~);
//->Left shift (<<):
//->Right shift(>>);
//->Zero-fill Right Shift(>>>);

//===> Logical  operators

//=>Logical And (&&):Returns true if both operands are true.

//->Let result=(5>3)&&(2<4);//true

//=>Logical OR (||): Returns true if at least one operand is true.

//-> Let result=(5>3)||(2>4); //true;

//Logical Not (!): Returns true if the operand is false.

//->let result =!(5>3);//false

//Unary operators(++,--)
console.log("Unary operator(++,--)");
let a = 10;
console.log(a)
console.log(++a)
console.log(a++);
console.log(a);

let b = 10;
console.log(b);
console.log(--b);
console.log(b--);
console.log(b);

//Binary operators
console.log("---Binary operators");
console.log("--Arithmetic operators()+,-,*,**,/,%--");
let a1 = 10;
let b1 = 3;


console.log("a1+b1=" + (a1 + b1));
console.log("a1-b1=" + (a1 - b1));
console.log("a1*b1=" + (a1 * b1));
console.log("a1/b1=" + (a1 / b1));
console.log("a1**b1=" + (a1 ** b1));
console.log("a1%b1=" + (a1 % b1));

//Comparison operator(<,>,<=,=>,==,===,!=,!==)
console.log("--Comparison operator--");
console.log("a1+b1=", (a1 < b1));
console.log("a1-b1=", (a1 > b1));
console.log("a1*b1=", (a1 <= b1));
console.log("a1/b1=", (a1 >= b1));
console.log("a1**b1=", (a1 == b1));
console.log("a1%b1=", (a1 === b1));
console.log("a1!=b1=", (a1 != b1));
console.log("a1!==b1=", (a1 !== b1));

//Logical operator-> &&,||,!;
console.log("---Logical operator----");
let a2 = 20;
let b2 = 20;

console.log("a2>=18 && b2>=18 =>" + (a2 >= 18 && b2 >= 18));
console.log("a2>=18 || b2>=18 =>" + (a2 >= 18 || b2 >= 18));
console.log("!a2>=18 || b2>=18 =>" + !(a2 >= 18 || b2 >= 18))

//Bitwise operator -> &,|,^,~,<<,>>,>>>
let a3 = 0, b3 = 1;

console.log("a3 & b3=" + (a3 & b3));
console.log("a3 1 b3=" + (a3 & b3));
console.log("a3 ^ b3=" + (a3 & b3));
console.log("~a3=" + (~a3) + ",b3=" + (~b3));

let c3 = 5;
console.log("c3<<2=" + (c3 << 2));
console.log("c3>>2=" + (c3 >> 2));
console.log("c3>>>2" + (c3 >>> 2));

//Assignment operator
console.log("Assignment operator")
let x = 10;
console.log(x)

x += 10
console.log(x);

x -= 10
console.log(x)

x *= 10;
console.log(x)

x /= 10;
console.log(x);

x %= 10;
console.log(x);

