import React, { Component } from 'react'
import Children_Comp from './Children_Comp'

interface StateTypes {
    name:string;
}

export default class Parent_Comp extends Component<object,StateTypes> {
    constructor(props:object){
        super(props)
        this.state = {
            name: "Nguyễn Văn Nam"
        }
    }
  render() {
    return (
      <div>
        <div>Họ và tên bên Component cha : {this.state.name}</div>
        <Children_Comp name={this.state.name}></Children_Comp>
      </div>
    )
  }
}
