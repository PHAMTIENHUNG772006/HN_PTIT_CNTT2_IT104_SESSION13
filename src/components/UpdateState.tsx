import React, { Component } from 'react'

interface StateTypes {
    companyName: string;
}
export default class UpdateState extends Component<object,StateTypes> {
    constructor(props:object){
        super(props);

        this.state = {
            companyName : "Rikkei Academy"
        }
    }
  render() {
    const handleChange = () =>{
        this.setState({
            companyName: "Rikkei Soft"
        })
    }
    return (
      <div>
        <h1>Tên Công ty: {this.state.companyName}</h1>
        <button onClick={handleChange}>ChangeName</button>
      </div>
    )
  }
}
