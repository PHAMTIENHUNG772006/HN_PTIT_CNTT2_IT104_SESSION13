import React, { Component } from "react";
interface StateTypes {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
}
export default class ColorComponent extends Component<object,StateTypes> {
  constructor(props: object) {
    super(props);
    this.state = {
      theme: "dark",
      language: "vietnamese",
    };
  }
  render() {
    const {theme, language} = this.state;

    const isLight = theme === "light";
    const backGroundColor = isLight ? "#fff" : "#000"
    const textColor = isLight ?  "#000" : "#fff";
    const checkLanguageAndLight = language === "vietnamese" ? isLight ? "sáng" : "tối" : isLight ? "Light" : "Dark"

    const LanguageText = language === "vietnamese" ? "Tiếng Việt" : "English";
    return <div style={{backgroundColor:backGroundColor,color:textColor, padding:"29px"}}>
        <div>Nền : {checkLanguageAndLight}</div>
        <div>Ngôn ngữ : {LanguageText}</div>
    </div>;
  }
}
