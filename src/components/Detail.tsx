import React, { Component } from 'react'
interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface PropTypes {
    posts: Post[];
}

interface StateTypes {
    posts: Post[];
}
export default class Detail extends Component<PropTypes,StateTypes> {
  render() {
    const {posts} = this.props;
    return (
      <div>
        <div>Danh sách bài viết</div>
        {posts.map((element) => (
            <div key={element.id}>
                <div> ID :{ element.id}</div>
                <div>Title : {element.title}</div>
                <div>Content : {element.content}</div>
                <div>Author : {element.author}</div>
                <br />
            </div>
        ))}
      </div>
    )
  }
}
