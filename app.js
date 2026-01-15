// const heading = React.createElement("h1", { id: "heading" }, "Helo World");
// console.log(heading);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);
const heading1 = React.createElement("h1", {}, "Hi this is Me");
const heading2 = React.createElement("h2", {}, "Hi this is You");

const child1 = React.createElement("div", { id: "child1" }, [
  heading1,
  heading2,
]);
const child2 = React.createElement("div", { id: "child2" }, [
  heading1,
  heading2,
]);
const parent = React.createElement("div", { id: "parent" }, [child1, child2]);

const root = ReactDOM.createRoot(document.getElementById("root"));
console.log(parent);
root.render(parent);
console.log(root.render(parent));
