import { useSelector } from "react-redux";
import Home from "./Home.jsx";
import MyCart from "./MyCart.jsx";

const Page = () => {
  const page = useSelector((state) => state.page);
  return <div>{page.home ? <Home /> : <MyCart />}</div>;
};

export default Page;
