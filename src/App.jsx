import { BrowserRouter } from "react-router-dom";

import Topbar from "./components/topbar";
import Home from "./pages/home";

function App() {
  return (
    <BrowserRouter>
      <Topbar />
      <Home />
    </BrowserRouter>
  );
}

export default App;