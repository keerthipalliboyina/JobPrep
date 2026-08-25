const oopsData = {

"Introduction to OOPS":[

{

title:"Introduction to OOPS",

youtube:"Kunal Kushwaha OOPS Java",

notes:[

"OOPS stands for Object-Oriented Programming System.",

"It organizes programs using Objects and Classes.",

"The four pillars are Encapsulation, Abstraction, Inheritance, and Polymorphism.",

"OOPS improves code reusability, maintainability, and security."

],

code:`class Student {

    int id;
    String name;

}

public class Main {

    public static void main(String[] args){

        Student s = new Student();

        s.id = 101;

        s.name = "John";

    }

}
`,

practice:[

"HackerRank Java OOP",

"GeeksforGeeks OOPS",

"LeetCode Java"

],

interview:[

"What is OOPS?",

"What are the four pillars of OOPS?",

"Advantages of OOPS?",

"Difference between Procedural and OOPS?"

]

}

],

"Class & Object":[

{

title:"Class & Object",

youtube:"Telusko Class and Object Java",

notes:[

"Class is a blueprint of an object.",

"Object is an instance of a class.",

"A class contains variables and methods."

],

code:`class Student{

    int id;

    String name;

}

public class Main{

    public static void main(String[] args){

        Student s = new Student();

        s.id = 1;

        s.name = "Alice";

    }

}
`,

practice:[

"HackerRank Java Classes",

"GeeksforGeeks"

],

interview:[

"What is a Class?",

"What is an Object?",

"Difference between Class and Object?"

]

}

],

"Constructors":[

{

title:"Constructors",

youtube:"Kunal Kushwaha Constructors",

notes:[

"Constructor initializes an object.",

"Constructor name is same as class name.",

"No return type.",

"Automatically called when object is created."

],

code:`class Student{

    Student(){

        System.out.println("Constructor Called");

    }

}

public class Main{

    public static void main(String[] args){

        Student s = new Student();

    }

}
`,

practice:[

"HackerRank Constructors"

],

interview:[

"What is Constructor?",

"Why Constructor is used?",

"Can Constructor return value?"

]

}

],

"Types of Constructors":[

{

title:"Types of Constructors",

youtube:"Gate Smashers Constructors",

notes:[

"Default Constructor",

"Parameterized Constructor",

"Copy Constructor (C++)"

],

code:`class Student{

    int id;

    Student(int id){

        this.id = id;

    }

}

public class Main{

    public static void main(String[] args){

        Student s = new Student(100);

    }

}
`,

practice:[

"GeeksforGeeks Constructors"

],

interview:[

"What are constructor types?",

"What is Parameterized Constructor?",

"Can we overload constructors?"

]

}

],

"Encapsulation":[

{

title:"Encapsulation",

youtube:"Kunal Kushwaha Encapsulation",

notes:[

"Wrapping data and methods into one unit.",

"Achieved using private variables.",

"Accessed using Getter and Setter methods."

],

code:`class Student{

    private int age;

    public void setAge(int age){

        this.age = age;

    }

    public int getAge(){

        return age;

    }

}
`,

practice:[

"HackerRank Encapsulation"

],

interview:[

"What is Encapsulation?",

"Advantages of Encapsulation?",

"What are Getter and Setter methods?"

]

}

],

"Abstraction":[

{

title:"Abstraction",

youtube:"Telusko Abstraction",

notes:[

"Hides implementation details.",

"Shows only essential features.",

"Implemented using Abstract Class and Interface."

],

code:`abstract class Animal{

    abstract void sound();

}

class Dog extends Animal{

    void sound(){

        System.out.println("Bark");

    }

}
`,

practice:[

"GeeksforGeeks Abstraction"

],

interview:[

"What is Abstraction?",

"How is Abstraction achieved?",

"Difference between Abstraction and Encapsulation?"

]

}

],

"Inheritance":[

{

title:"Inheritance",

youtube:"Kunal Kushwaha Inheritance",

notes:[

"Inheritance allows one class to acquire the properties and methods of another class.",

"It promotes code reusability.",

"The parent class is called Superclass.",

"The child class is called Subclass."

],

code:`class Animal{

    void sound(){

        System.out.println("Animal Sound");

    }

}

class Dog extends Animal{

    void bark(){

        System.out.println("Dog Bark");

    }

}

public class Main{

    public static void main(String[] args){

        Dog d = new Dog();

        d.sound();

        d.bark();

    }

}
`,

practice:[

"HackerRank Inheritance",

"GeeksforGeeks Inheritance"

],

interview:[

"What is Inheritance?",

"What are its advantages?",

"Difference between Superclass and Subclass?"

]

}

],

"Types of Inheritance":[

{

title:"Types of Inheritance",

youtube:"Gate Smashers Types of Inheritance",

notes:[

"Single Inheritance",

"Multilevel Inheritance",

"Hierarchical Inheritance",

"Multiple Inheritance (using Interfaces in Java)",

"Hybrid Inheritance"

],

code:`class A{}

class B extends A{}

class C extends B{}
`,

practice:[

"GeeksforGeeks Inheritance Types"

],

interview:[

"What are the types of Inheritance?",

"Does Java support Multiple Inheritance?",

"How is Multiple Inheritance achieved in Java?"

]

}

],

"Polymorphism":[

{

title:"Polymorphism",

youtube:"Telusko Polymorphism",

notes:[

"Polymorphism means many forms.",

"It allows the same method to perform different tasks.",

"It is of two types:",

"Compile-time Polymorphism",

"Run-time Polymorphism"

],

code:`class Animal{

    void sound(){

        System.out.println("Animal");

    }

}

class Dog extends Animal{

    void sound(){

        System.out.println("Dog");

    }

}
`,

practice:[

"HackerRank Polymorphism"

],

interview:[

"What is Polymorphism?",

"Types of Polymorphism?",

"Advantages of Polymorphism?"

]

}

],

"Method Overloading":[

{

title:"Method Overloading",

youtube:"Kunal Kushwaha Method Overloading",

notes:[

"Same method name.",

"Different parameters.",

"Compile-time Polymorphism."

],

code:`class Demo{

    void add(int a,int b){

        System.out.println(a+b);

    }

    void add(int a,int b,int c){

        System.out.println(a+b+c);

    }

}
`,

practice:[

"HackerRank Java Overloading"

],

interview:[

"What is Method Overloading?",

"Can return type alone overload methods?",

"Why is it Compile-time Polymorphism?"

]

}

],

"Method Overriding":[

{

title:"Method Overriding",

youtube:"Telusko Method Overriding",

notes:[

"Same method name.",

"Same parameters.",

"Different implementation in child class.",

"Run-time Polymorphism."

],

code:`class Animal{

    void sound(){

        System.out.println("Animal");

    }

}

class Dog extends Animal{

    @Override

    void sound(){

        System.out.println("Dog");

    }

}
`,

practice:[

"GeeksforGeeks Overriding"

],

interview:[

"What is Method Overriding?",

"Difference between Overloading and Overriding?",

"What is @Override annotation?"

]

}

],

"Interfaces":[

{

title:"Interfaces",

youtube:"Kunal Kushwaha Interfaces",

notes:[

"Interface provides complete abstraction.",

"It contains abstract methods.",

"A class implements an interface.",

"Supports Multiple Inheritance."

],

code:`interface Animal{

    void sound();

}

class Dog implements Animal{

    public void sound(){

        System.out.println("Dog");

    }

}
`,

practice:[

"HackerRank Interfaces"

],

interview:[

"What is Interface?",

"Difference between Interface and Abstract Class?",

"Can Interfaces have constructors?"

]

}

],

"Abstract Classes":[

{

title:"Abstract Classes",

youtube:"Gate Smashers Abstract Class",

notes:[

"Cannot be instantiated.",

"Can contain abstract and concrete methods.",

"Used to achieve abstraction."

],

code:`abstract class Animal{

    abstract void sound();

}

class Dog extends Animal{

    void sound(){

        System.out.println("Dog");

    }

}
`,

practice:[

"GeeksforGeeks Abstract Class"

],

interview:[

"What is Abstract Class?",

"Can an Abstract Class have constructors?",

"When should Abstract Class be used?"

]

}

],

"Static Keyword":[

{

title:"Static Keyword",

youtube:"Telusko Static Keyword Java",

notes:[

"Static members belong to the class, not to objects.",

"Static variables are shared among all objects.",

"Static methods can be called without creating an object.",

"Static blocks execute once when the class is loaded."

],

code:`class Student{

    static String college = "AEC";

    String name;

    Student(String name){

        this.name = name;

    }

    void display(){

        System.out.println(name + " " + college);

    }

}
`,

practice:[

"GeeksforGeeks Static Keyword",

"HackerRank Java Static"

],

interview:[

"What is static keyword?",

"Can a static method access non-static variables?",

"What is a static block?"

]

}

],

"Final Keyword":[

{

title:"Final Keyword",

youtube:"Kunal Kushwaha Final Keyword",

notes:[

"final variable cannot be modified.",

"final method cannot be overridden.",

"final class cannot be inherited."

],

code:`final class Demo{

}

final int age = 20;
`,

practice:[

"GeeksforGeeks Final Keyword"

],

interview:[

"What is final keyword?",

"What can be declared final?",

"Can we inherit a final class?"

]

}

],

"this & super Keyword":[

{

title:"this & super Keyword",

youtube:"Telusko this and super",

notes:[

"this refers to the current object.",

"super refers to the parent class object.",

"Used to call constructors and methods."

],

code:`class Animal{

    Animal(){

        System.out.println("Animal");

    }

}

class Dog extends Animal{

    Dog(){

        super();

        System.out.println("Dog");

    }

}
`,

practice:[

"HackerRank Java OOP"

],

interview:[

"What is this keyword?",

"What is super keyword?",

"Difference between this and super?"

]

}

],

"Exception Handling":[

{

title:"Exception Handling",

youtube:"Kunal Kushwaha Exception Handling",

notes:[

"Exception is a runtime error.",

"Handled using try-catch-finally.",

"throw and throws keywords.",

"Custom Exceptions."

],

code:`try{

    int a = 10/0;

}

catch(Exception e){

    System.out.println(e);

}

finally{

    System.out.println("Done");

}
`,

practice:[

"HackerRank Java Exception Handling"

],

interview:[

"What is Exception?",

"Difference between Checked and Unchecked Exception?",

"What is finally block?",

"Difference between throw and throws?"

]

}

],

"Garbage Collection":[

{

title:"Garbage Collection",

youtube:"Telusko Garbage Collection",

notes:[

"Garbage Collector automatically frees unused memory.",

"Runs automatically by JVM.",

"System.gc() requests garbage collection."

],

code:`Student s = new Student();

s = null;

System.gc();
`,

practice:[

"GeeksforGeeks Garbage Collection"

],

interview:[

"What is Garbage Collection?",

"Can we force Garbage Collection?",

"What is System.gc()?"

]

}

],

"SOLID Principles":[

{

title:"SOLID Principles",

youtube:"Kunal Kushwaha SOLID Principles",

notes:[

"S - Single Responsibility Principle",

"O - Open Closed Principle",

"L - Liskov Substitution Principle",

"I - Interface Segregation Principle",

"D - Dependency Inversion Principle"

],

code:`// SOLID Principles are design principles
// used for writing maintainable code.
`,

practice:[

"GeeksforGeeks SOLID Principles"

],

interview:[

"What are SOLID Principles?",

"Explain SRP.",

"What is Dependency Inversion?"

]

}

],

"Interview Questions":[

{

title:"Top OOPS Interview Questions",

youtube:"Java OOPS Interview Questions",

notes:[

"Class vs Object",

"Abstraction vs Encapsulation",

"Overloading vs Overriding",

"Interface vs Abstract Class",

"this vs super",

"Static vs Final",

"Constructor vs Method",

"Compile Time vs Runtime Polymorphism"

],

code:`// Revise all OOPS concepts before interviews.
`,

practice:[

"GeeksforGeeks OOPS Quiz",

"HackerRank Java"

],

interview:[

"Explain all four pillars of OOPS.",

"Why is Java called Object-Oriented?",

"What is Multiple Inheritance?",

"Difference between Interface and Abstract Class?",

"Difference between Overloading and Overriding?"

]

}

]

};