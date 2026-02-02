import Navbar from "./components/Navbar";
import "./App.css";
import { Provider } from "react-redux";
import { store } from "./redux/proucts/store.js";
import Page from "./pages/Pages.jsx";

function App() {
  return (
    <Provider store={store}>
      <Navbar />
      <Page />
    </Provider>
  );
}

export default App;
