import React, { Component } from 'react'

type PropTypes = {
    name: string;
}
type StateTypes = {
    name:string;
}
export default class Exercises1 extends Component<PropTypes,StateTypes>{

    constructor(props:PropTypes){
        super(props)
        this.state = {
            name : "Nguyễn Văn A"
        };
    }
  render() {
    return (
      <div>
        <h1>Họ và tên {this.state.name} </h1>
      </div>
    )
  }
}
