import React, { Component } from "react";
import ChildComponent from "./ChildComponent";

interface Product {
  id: number;
  nameProduct: string;
  price: number;
  quantity: number;
}

interface PropTypes {
  product: Product;
}
export default class ParentComponent extends Component<object,PropTypes> {
  constructor(props:object){
    super(props);

    this.state = {
     product : {
      id: 1,
      nameProduct: "Bưởi ba roi",
      price: 12000,
      quantity: 6
     }
    }
  }
  render() {
    return (
      <div>
      <ChildComponent product={this.state.product}/>
      </div>
    );
  }
}
