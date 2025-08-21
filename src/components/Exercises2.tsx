import React, { Component } from "react";

type PropTypes = {
  id?: number;
  name?: string;
  date?: string;
  dress?: string;
};
type StateTypes = {
  id: number;
  name: string;
  date: string;
  address: string;
};
export default class Exercises2 extends Component<PropTypes, StateTypes> {
  constructor(props: PropTypes) {
    super(props);
    this.state = {
      id: 1,
      name: "Nguyễn Văn Sơn",
      date: "20/12/2012",
      address: "Hà Nội",
    };
  }
  render() {
    return (
      <div style={{textAlign:"left"}}>
        <h2>Thông tin cá nhân</h2>
        <div>ID : {this.state.id}</div>
        <div>NAME : {this.state.name}</div>
        <div>DATE : {this.state.date}</div>
        <div>DRESS : {this.state.address}</div>
      </div>
    );
  }
}
