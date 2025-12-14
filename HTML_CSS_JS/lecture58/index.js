let name = 'Manish';

function outerFunction() {
    let name = 'Deep';
    function innerFunction() {
        let name = 'Bhai';
        console.log('Hello ' + name);
    }
    innerFunction();
}
outerFunction();
/*Key Concepts
Scope Chain

Each function creates its own scope
Inner scopes can access outer scopes
JavaScript looks for variables from inner to outer scope
Variable Shadowing

Each scope declares its own name variable
Inner declarations hide (shadow) outer ones
When console.log() runs, it uses 'Bhai'
Execution Flow

outerFunction() is called
Creates scope with name = 'Deep'
innerFunction() is called
Creates scope with name = 'Bhai'
Prints "Hello Bhai"
Output/*

