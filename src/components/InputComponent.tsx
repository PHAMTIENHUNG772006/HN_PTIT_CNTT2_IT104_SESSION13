import React, { Component, type ChangeEvent } from 'react'
interface StateTypes {
    input:string;
}
export default class InputComponent extends Component<object,StateTypes> {
    constructor(props:object){
        super(props);

        this.state = {
            input: ""
        }
    }
     handleChangeInput = (e: ChangeEvent<HTMLInputElement>) =>{
            this.setState({
                input : e.target.value
            })
        }
  render() {
    return (
      <div>
        <h2>Dữ liệu : {this.state.input}</h2>
        <input type="text" onChange={this.handleChangeInput} />
      </div>
    )
  }
}
