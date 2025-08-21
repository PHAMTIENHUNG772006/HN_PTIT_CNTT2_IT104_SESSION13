import React, { Component } from "react";
interface Jod {
  id: number;
  name: string;
  assign: string;
  status: boolean;
  date:string;
}

interface StateTypes {
  jobs: Jod[];
}
export default class TodoList extends Component<object, StateTypes> {
  constructor(props: object) {
    super(props);
    this.state = {
      jobs: [
        {
          id: 1,
          name: "Học React",
          assign: "Nguyễn Văn A",
          status: false,
           date: this.createAt(),
        },
        {
          id: 2,
          name: "Làm bài tập TypeScript",
          assign: "Trần Văn B",
          status: true,
          date: this.createAt(),
        },
      ],
    };
  }
   createAt = ():string => {
        const newDate = new Date();

        const day = String(newDate.getDate()).padStart(2,"0");
        const month = String(newDate.getMonth() + 1).padStart(2,"0");
        const year = newDate.getFullYear();
        return `${day}/${month}/${year}`;
 }
  render() {
    const { jobs } = this.state;
    return (
      <div>
        <table style={{border:"1px solid",borderCollapse:"collapse"}}>
          <thead>
            <tr>
              <th>STT</th>
              <th>Tên công việc</th>
              <th>Người thực hiện</th>
              <th>Trạng thái</th>
              <th>Thời gian tạo</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
                {jobs.map((element) => (
                   <tr key={element.id}>
                    <td style={{padding:"12px"}}>{element.id}</td>
                    <td style={{padding:"12px"}}>{element.assign}</td>
                    <td style={{padding:"12px"}}>{element.name}</td>
                    <td style={{padding:"12px"}}>{element.status ? "Hoàn thành" : "Chưa hoàn thành"}</td>
                    <td style={{padding:"12px"}}>{element.date}</td>
                    <td style={{display:"flex", gap:"3px"}}>
                        <button style={{padding:"12px"}}>Sửa</button>
                        <button style={{padding:"12px"}}>Xoá</button>
                    </td>
                   </tr>
                ))}
          </tbody>
        </table>
      </div>
    );
  }
}
