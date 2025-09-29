import React from "react";

class ImageComponent extends React.Component {
  render() {
    return <img src={this.props.ImgSrc} alt={this.props.ImgAlt} width={this.props.ImgWidth} className="rounded m-2" />;
  }
}

export default ImageComponent;
