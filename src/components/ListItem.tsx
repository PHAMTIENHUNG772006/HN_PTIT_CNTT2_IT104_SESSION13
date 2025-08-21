import React, { Component } from 'react'

interface PropTypes  {
    content:string;
    id?:number;
    children?:React.ReactNode
}

export default class ListItem extends Component<PropTypes> {
    static defaultProp = {
        id : 1
    }

    constructor(props:PropTypes){
        super(props)
    }
  render() {
    return (
      <div>
        {this.props.children}
        {this.props.id} 
        {this.props.content}
      </div>
    )
  }
}
