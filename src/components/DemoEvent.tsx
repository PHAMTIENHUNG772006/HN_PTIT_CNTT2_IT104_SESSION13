import React, { Component } from 'react'

type PropTypes = {
    slogan?:string;
};

type StateTypes = {
    companyName?:string;
    age:3;
}
export default class DemoEvent extends Component<PropTypes, StateTypes> {
    constructor(props:PropTypes){
        super(props);
        // khai báo state

        this.state = {
            companyName : "Rikkei education",
            age:3
        }
    }

  render() {

    const handleChangeName = ():void =>{
        this.setState({
            companyName :"Rikkei Mankai"
        })
    }
    return (
      <div>
        <h2>Company Name : {this.state.companyName}</h2>
        <h2>Company Age : {this.state.age}</h2>
        <button onClick={handleChangeName}>ChangeName</button>
      </div>
    )
  }
}
