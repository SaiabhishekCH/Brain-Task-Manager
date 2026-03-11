
import {Dashboard} from "./pages/dashboard";
import { SignIn } from "./pages/signinPage";
import { SignUp } from "./pages/signupPage";
import { BrowserRouter , Routes , Route } from "react-router-dom";

function App() {

  return(
    <BrowserRouter>
      <Routes>
        <Route path="/signup"element = {<SignUp/>}/>
        <Route path = "/signin" element = {<SignIn/>}/>
        <Route path = "/dashboard" element={<Dashboard/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
