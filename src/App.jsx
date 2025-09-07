import Home from "./components/Home/Home";
//toaster added
import { Toaster } from "react-hot-toast";
const App = () => {
  return (
    <div>
      <Toaster position="top-right" />
      <Home />
    </div>
  );
};

export default App;
