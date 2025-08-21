import React, { Component } from "react";
import Detail from "./Detail";
interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}
interface PropTypes {
    posts: Post[];
}

export default class ListPost extends Component<object,PropTypes> {

  constructor(props:object){
    super(props)

    this.state = {
        posts: [
            {id:1,title:"Tại sao nên học React",content:"Học React để làm gì",author:"hung"},
            {id:2,title:"Prop trong  React",content:"Prop giúp truyền dữ liệu",author:"quang"},
            {id:3,title:"TState trong React",content:"State giúp giữ dữ liệu bên trong 1 component",author:"hoan"},
        ]
    }
  }
  render() {
    return <div>
        <Detail posts = {this.state.posts} ></Detail>
    </div>;
  }
}
