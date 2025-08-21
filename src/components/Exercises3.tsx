import React, { Component } from "react";

interface User {
  id: number;
  name: string;
  age: number;
}

interface StateTypes {
  users: User[];
}

export default class Exercises3 extends Component<object, StateTypes> {
  constructor(props: StateTypes) {
    super(props);

    this.state = {
      users: [
        { id: 1, name: "Hưng", age: 12 },
        { id: 2, name: "Quang", age: 13 },
        { id: 3, name: "Lợi", age: 7 },
      ],
    };
  }

  render() {
    const { users } = this.state;
    return (
      <div>
        <table border={1} style={{borderCollapse:"collapse"}}>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>AGE</th>
            </tr>
          </thead>
          <tbody>
            {users.map((element) => 
              <tr key={element.id}>
                <td>{element.id}</td>
                <td>{element.name}</td>
                <td>{element.age}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }
}
