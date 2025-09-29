import "./App.css";
import SectionComponent from "./components/SectionComponent";

function App() {
  return (
    <div className="container mt-4">
      <h1 className="text-center">Ciao React!</h1>

      <SectionComponent
        ImgSrc="https://plus.unsplash.com/premium_photo-1677181729163-33e6b59d5c8f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        ImgAlt="Immagine 1"
        ImgWidth={50}
        ButtonText="click"
      />

      <SectionComponent
        ImgSrc="https://plus.unsplash.com/premium_photo-1741732496845-19aa55ee05c4?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        ImgAlt="Immagine 2"
        ImgWidth={100}
        ButtonText="kcilc"
      />
    </div>
  );
}

export default App;
