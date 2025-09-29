import React from "react";
import ButtonComponent from "./ButtonComponent";
import ImageComponent from "./ImageComponent";

function SectionComponent(props) {
  return (
    <div className="row d-flex justify-content-center align-items-center my-4">
      <div className="col-12 text-center">
        <ImageComponent ImgSrc={props.ImgSrc} ImgAlt={props.ImgAlt} width={props.ImgWidth} />
      </div>
      <div className="text-center">
        <ButtonComponent text={props.ButtonText} />
      </div>
    </div>
  );
}

export default SectionComponent;
