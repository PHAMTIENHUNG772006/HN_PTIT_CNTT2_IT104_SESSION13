import React, { Component } from 'react'

interface Product {
  id: number;
  nameProduct: string;
  price: number;
  quantity: number;
}

interface PropTypes {
  product: Product;
}

interface StateTypes {
  product: Product;
}
export default class ChildComponent extends Component<PropTypes,StateTypes> {
  render() {
        const { product } = this.props;
    return (
     <>
      <div>
        <div>Dữ liệu trong component con</div>
        <div>ID : {product.id}</div>
        <div>Product Name: {product.nameProduct}</div>
        <div>Price : {product.price}</div>
        <div>Quantity : {product.quantity}</div>
      </div>
     </>
    )
  }
}
