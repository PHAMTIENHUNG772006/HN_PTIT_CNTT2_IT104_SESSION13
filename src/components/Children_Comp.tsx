import React, { Component } from 'react'

interface PropTypes {
    name:string
}

interface StateTypes {
    name:string
}
export default class Children_Comp extends Component<PropTypes,StateTypes> {
    constructor(props:PropTypes){
        super(props)
        this.state = {
            name: this.props.name,
        }
    }
  render() {
    return (
      <div>
        <div>Họ và tên bên Component con : {this.state.name}</div>
      </div>
    )
  }
}
