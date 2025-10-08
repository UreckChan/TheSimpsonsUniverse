import Footer from "./footer";
import Header from "./header";

const Template = ({ children }) => {
  return (
    <>
    <Header />
      {children}
    <Footer/>
    </>
  );
};

export default Template;