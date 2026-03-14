const ele1=React.createElement("li",{className:"bg-blue-400 p-5 text-center"},"HTMl");
const ele2=React.createElement("li",{className:"bg-blue-500 p-5 text-center"},"CSS");
const ele3=React.createElement("li",{className:"bg-blue-600 p-5 text-center"},"JAVASCRIPT");
const ele4=React.createElement("li",{className:"bg-blue-700 p-5 text-center"},"REACT-JS");


const container=React.createElement("ul",{},[ele1,ele2,ele3,ele4]);

const root=ReactDOM.createRoot(document.querySelector("#first"));
root.render(container);