{/* <div id="parent">
    <div id ="child1">
        <h1 id ="heading">i am an heading1</h1>
        <h2 id = "heading2">i am an hading2 </h2>
    </div>
    <div id ="child2">
        <h1 id ="heading">i am an heading1</h1>
        <h2 id = "heading2">i am an hading2 </h2>
    </div>
</div> */}
// Nested html structure inside react

const parent = React.createElement(
    "div",
    {id: "parent"},
    [React.createElement("div", {id: "child"}, 
    [React.createElement("h1", {id: "heading1"}, "I am an heading1  tag!"),
    React.createElement("h1", {id: "heading2"}, "I am an heading2 tag!")]),
    React.createElement("div", {id: "child"}, 
    [React.createElement("h1", {id: "heading1"}, "I am an heading1  tag!"),
    React.createElement("h1", {id: "heading2"}, "I am an heading2 tag!")])
] 
)  // it is mor complicated 
// JSX


// const heading = React.createElement( // react Element 
//     "h1",
//      {id:"heading",xyz:"abc"},// attributes of tag 
//       "Hello World From React !"
//     );

 console.log(parent); //object
 const root = ReactDOM.createRoot(document.getElementById("root"));
 root.render(parent); // these rnder not only render things it replaces things also in root