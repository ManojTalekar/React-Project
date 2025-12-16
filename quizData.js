export const quizData = {
  html: [
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Markup Language",
        "Hyperlinking Text Marking Language",
      ],
      answer: "HyperText Markup Language",
    },
    {
      question: "Who is making the Web standards?",
      options: ["Mozilla", "Microsoft", "The World Wide Web Consortium", "Google"],
      answer: "The World Wide Web Consortium",
    },
    {
      question: "Choose the correct HTML element for the largest heading:",
      options: ["<heading>", "<h6>", "<head>", "<h1>"],
      answer: "<h1>",
    },
    {
      question: "What is the correct HTML element for inserting a line break?",
      options: ["<break>", "<lb>", "<br>", "<line>"],
      answer: "<br>",
    },
    {
      question: "Which character is used to indicate an end tag?",
      options: ["^", "/", "<", "*"],
      answer: "/",
    },
    {
      question: "How can you make a numbered list?",
      options: ["<ol>", "<ul>", "<dl>", "<list>"],
      answer: "<ol>",
    },
    {
      question: "What is the correct HTML element to define important text?",
      options: ["<strong>", "<important>", "<b>", "<i>"],
      answer: "<strong>",
    },
    {
      question: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
      options: ["alt", "src", "title", "longdesc"],
      answer: "alt",
    },
    {
      question: "Choose the correct HTML element to define emphasized text",
      options: ["<em>", "<italic>", "<i>", "<stress>"],
      answer: "<em>",
    },
    {
      question: "Which HTML element defines the title of a document?",
      options: ["<head>", "<title>", "<meta>", "<header>"],
      answer: "<title>",
    },
    {
      question: "In HTML, which attribute is used to specify inline styles?",
      options: ["class", "style", "font", "styles"],
      answer: "style",
    },
    {
      question: "What is the correct HTML for creating a hyperlink?",
      options: [
        '<a href="http://example.com">Example</a>',
        '<a url="http://example.com">Example</a>',
        '<link href="http://example.com">Example</link>',
        '<hyperlink src="http://example.com">Example</hyperlink>',
      ],
      answer: '<a href="http://example.com">Example</a>',
    },
    {
      question: "Which doctype is correct for HTML5?",
      options: ["<!DOCTYPE html>", "<!DOCTYPE HTML5>", "<!DOCTYPE>", "<DOCTYPE html>"],
      answer: "<!DOCTYPE html>",
    },
    {
      question: "How can you open a link in a new tab/browser window?",
      options: ['target="_blank"', 'target="_self"', 'target="_new"', 'target="_parent"'],
      answer: 'target="_blank"',
    },
    {
      question: "Which element is used to specify a footer for a document or section?",
      options: ["<footer>", "<bottom>", "<section-footer>", "<foot>"],
      answer: "<footer>",
    },
  ],

  css: [
    {
      question: "What does CSS stand for?",
      options: [
        "Creative Style Sheets",
        "Cascading Style Sheets",
        "Computer Style Sheets",
        "Colorful Style Sheets",
      ],
      answer: "Cascading Style Sheets",
    },
    {
      question: "Which HTML tag is used to define an internal style sheet?",
      options: ["<style>", "<css>", "<script>", "<link>"],
      answer: "<style>",
    },
    {
      question: "Which property is used to change the background color?",
      options: ["bgcolor", "background-color", "color", "backgroundColor"],
      answer: "background-color",
    },
    {
      question: "How do you add a background color for all <h1> elements?",
      options: [
        "h1 {background-color:#FFFFFF;}",
        "h1.all {background-color:#FFFFFF;}",
        "all.h1 {background-color:#FFFFFF;}",
        "h1 {bgcolor:#FFFFFF;}",
      ],
      answer: "h1 {background-color:#FFFFFF;}",
    },
    {
      question: "Which CSS property controls the text size?",
      options: ["font-style", "text-size", "font-size", "text-style"],
      answer: "font-size",
    },
    {
      question: "How do you make each word in a text start with a capital letter?",
      options: [
        "text-transform:capitalize",
        "text-style:capitalize",
        "transform:capitalize",
        "You can't do that with CSS",
      ],
      answer: "text-transform:capitalize",
    },
    {
      question: "Which property is used to change the font of an element?",
      options: ["font-weight", "font-family", "font-style", "text-style"],
      answer: "font-family",
    },
    {
      question: "How do you make the text bold?",
      options: ["font-weight:bold;", "font-style:bold;", "font:bold;", "text-weight:bold;"],
      answer: "font-weight:bold;",
    },
    {
      question: "Which property is used to change the left margin of an element?",
      options: ["margin-left", "padding-left", "indent", "margin"],
      answer: "margin-left",
    },
    {
      question: "How do you select an element with id 'demo'?",
      options: ["#demo", ".demo", "*demo", "demo"],
      answer: "#demo",
    },
    {
      question: "How do you select elements with class name 'test'?",
      options: [".test", "#test", "*test", "test"],
      answer: ".test",
    },
    {
      question: "How do you insert a comment in a CSS file?",
      options: [
        "/* this is a comment */",
        "// this is a comment",
        "// this is a comment //",
        "<!-- this is a comment -->",
      ],
      answer: "/* this is a comment */",
    },
    {
      question: "Which CSS property controls the space between letters?",
      options: ["letter-spacing", "word-spacing", "line-height", "text-indent"],
      answer: "letter-spacing",
    },
    {
      question: "Which property is used to change the font color of text?",
      options: ["fgcolor", "text-color", "color", "font-color"],
      answer: "color",
    },
    {
      question: "How do you make a list that lists its items with squares?",
      options: [
        "list-style-type: square;",
        "list-type: square;",
        "list: square;",
        "list-style: squares;",
      ],
      answer: "list-style-type: square;",
    },
  ],

  sql: [
    {
      question: "What does SQL stand for?",
      options: [
        "Structured Query Language",
        "Strong Question Language",
        "Structured Question Language",
        "Stylish Query Language",
      ],
      answer: "Structured Query Language",
    },
    {
      question: "Which SQL statement is used to extract data from a database?",
      options: ["GET", "SELECT", "EXTRACT", "OPEN"],
      answer: "SELECT",
    },
    {
      question: "Which SQL statement is used to delete data from a database?",
      options: ["REMOVE", "DELETE", "DROP", "CLEAR"],
      answer: "DELETE",
    },
    {
      question: "Which SQL statement is used to insert new data in a database?",
      options: ["INSERT INTO", "ADD", "INSERT NEW", "ADD NEW"],
      answer: "INSERT INTO",
    },
    {
      question: "Which clause is used to filter records in SQL?",
      options: ["FILTER", "WHERE", "GROUP BY", "ORDER BY"],
      answer: "WHERE",
    },
    {
      question: "How do you select all columns from a table named 'Customers'?",
      options: ["SELECT * FROM Customers;", "SELECT all FROM Customers;", "SELECT all;", "SELECT FROM Customers;"],
      answer: "SELECT * FROM Customers;",
    },
    {
      question: "Which command is used to create a new table?",
      options: ["CREATE TABLE", "NEW TABLE", "MAKE TABLE", "ADD TABLE"],
      answer: "CREATE TABLE",
    },
    {
      question: "Which keyword is used to sort the result-set?",
      options: ["SORT BY", "ORDER BY", "GROUP BY", "ARRANGE BY"],
      answer: "ORDER BY",
    },
    {
      question: "Which SQL function is used to count the number of rows?",
      options: ["COUNT()", "SUM()", "NUMBER()", "TOTAL()"],
      answer: "COUNT()",
    },
    {
      question: "Which SQL statement is used to update data in a database?",
      options: ["UPDATE", "MODIFY", "CHANGE", "SAVE"],
      answer: "UPDATE",
    },
    {
      question: "Which command is used to remove a table and its data?",
      options: ["DELETE TABLE", "DROP TABLE", "REMOVE TABLE", "CLEAR TABLE"],
      answer: "DROP TABLE",
    },
    {
      question: "Which SQL statement is used to return only different values?",
      options: ["SELECT DISTINCT", "SELECT UNIQUE", "SELECT DIFFERENT", "SELECT VARIED"],
      answer: "SELECT DISTINCT",
    },
    {
      question: "How do you select the first 10 records from a table in SQL?",
      options: [
        "SELECT TOP 10 * FROM table_name;",
        "SELECT FIRST 10 * FROM table_name;",
        "SELECT * FROM table_name LIMIT 10;",
        "SELECT * FROM table_name FETCH FIRST 10 ROWS ONLY;",
      ],
      answer: "SELECT TOP 10 * FROM table_name;",
    },
    {
      question: "Which clause is used to group rows sharing a property?",
      options: ["GROUP BY", "ORDER BY", "WHERE", "HAVING"],
      answer: "GROUP BY",
    },
    {
      question: "Which clause is used to filter groups after grouping?",
      options: ["WHERE", "HAVING", "FILTER", "ORDER BY"],
      answer: "HAVING",
    },
  ],

  python: [
    {
      question: "What is the correct file extension for Python files?",
      options: [".pyth", ".pt", ".py", ".pyt"],
      answer: ".py",
    },
    {
      question: "How do you create a variable with the numeric value 5?",
      options: ["x = 5", "x = int(5)", "Both are correct", "None of the above"],
      answer: "Both are correct",
    },
    {
      question: "Which keyword is used for function in Python?",
      options: ["func", "def", "function", "define"],
      answer: "def",
    },
    {
      question: "How do you start a comment in Python?",
      options: ["// comment", "# comment", "/* comment */", "-- comment"],
      answer: "# comment",
    },
    {
      question: "Which operator is used for exponentiation?",
      options: ["^", "**", "%", "//"],
      answer: "**",
    },
    {
      question: "Which method can be used to convert a string to lowercase?",
      options: ["lower()", "toLowerCase()", "tolower()", "Lower()"],
      answer: "lower()",
    },
    {
      question: "How do you create a list in Python?",
      options: ["list = []", "list = ()", "list = {}", "list = <>"],
      answer: "list = []",
    },
    {
      question: "Which keyword is used to create a class in Python?",
      options: ["class", "def", "struct", "object"],
      answer: "class",
    },
    {
      question: "What is the output of: print(type(10))?",
      options: ["<class 'int'>", "<type 'int'>", "int", "integer"],
      answer: "<class 'int'>",
    },
    {
      question: "How do you insert an element at the end of a list named 'mylist'?",
      options: ["mylist.add()", "mylist.append()", "mylist.insertEnd()", "mylist.push()"],
      answer: "mylist.append()",
    },
    {
      question: "What is the correct way to import the math module?",
      options: ["import math", "include math", "using math", "require math"],
      answer: "import math",
    },
    {
      question: "Which function is used to get user input in Python 3?",
      options: ["input()", "scanf()", "gets()", "read()"],
      answer: "input()",
    },
    {
      question: "What is the output of: print(bool('False'))?",
      options: ["True", "False", "0", "1"],
      answer: "True",
    },
    {
      question: "How do you create a dictionary in Python?",
      options: ["dict = {}", "dict = []", "dict = ()", "dict = <>"],
      answer: "dict = {}",
    },
    {
      question: "Which statement is used to handle exceptions?",
      options: ["try-except", "catch", "handle", "except"],
      answer: "try-except",
    },
  ],

  java: [
    {
      question: "Which data type is used to create a variable that should store text?",
      options: ["String", "Txt", "myString", "string"],
      answer: "String",
    },
    {
      question: "How do you create a variable with the numeric value 5?",
      options: ["int x = 5;", "x = 5;", "num x = 5;", "integer x = 5;"],
      answer: "int x = 5;",
    },
    {
      question: "Which method can be used to find the length of a string?",
      options: ["length()", "getLength()", "len()", "size()"],
      answer: "length()",
    },
    {
      question: "How do you start a comment in Java?",
      options: ["// comment", "# comment", "/* comment */", "<!-- comment -->"],
      answer: "// comment",
    },
    {
      question: "Which keyword is used to create a class in Java?",
      options: ["class", "Class", "struct", "object"],
      answer: "class",
    },
    {
      question: "Which operator is used to compare two values?",
      options: ["==", "=", "<>", "!="],
      answer: "==",
    },
    {
      question: "Which method is the entry point of a Java program?",
      options: ["main()", "start()", "run()", "init()"],
      answer: "main()",
    },
    {
      question: "Which keyword is used to inherit a class in Java?",
      options: ["extends", "implements", "inherits", "super"],
      answer: "extends",
    },
    {
      question: "What is the size of int in Java?",
      options: ["32 bit", "64 bit", "16 bit", "Depends on the system"],
      answer: "32 bit",
    },
    {
      question: "Which package contains the Scanner class?",
      options: ["java.util", "java.io", "java.lang", "java.awt"],
      answer: "java.util",
    },
    {
      question: "How do you create an object of class Car?",
      options: [
        "Car myCar = new Car();",
        "myCar = Car();",
        "Car myCar;",
        "new Car myCar();",
      ],
      answer: "Car myCar = new Car();",
    },
    {
      question: "Which exception is thrown when an array is accessed with an illegal index?",
      options: [
        "ArrayIndexOutOfBoundsException",
        "IllegalAccessException",
        "IndexOutOfRangeException",
        "ArrayException",
      ],
      answer: "ArrayIndexOutOfBoundsException",
    },
    {
      question: "What is the default value of a boolean variable?",
      options: ["false", "true", "0", "null"],
      answer: "false",
    },
    {
      question: "Which of these is not a Java keyword?",
      options: ["static", "Boolean", "void", "private"],
      answer: "Boolean",
    },
    {
      question: "Which method is called to start a thread?",
      options: ["start()", "run()", "init()", "begin()"],
      answer: "start()",
    },
  ],
};
