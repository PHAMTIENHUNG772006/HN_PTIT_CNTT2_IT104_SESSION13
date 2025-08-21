import React, { Component } from "react";
// import ListItem from './components/ListItem'
// import Exercises3 from "./components/Exercises3";
// import Parent_Comp from "./components/Parent_Comp";
// import Exercises1 from './components/Exercises1'
// import Exercises2 from './components/Exercises2'
// import ParentComponent from "./components/ParentComponent";
// import ListItem from "./components/ListItem";
// import ListPost from "./components/ListPost";
// import ColorComponent from "./components/ColorComponent";
// import TodoList from "./components/TodoList";
import UpdateState from "./components/UpdateState";
import InputComponent from "./components/InputComponent";
export default class App extends Component {
  handleClick(event: React.MouseEvent){
    console.log("phương thức của lớp" + event);
  }
  render() {
    return (
      <>
       <InputComponent></InputComponent>
      </>
    );
  }
}
