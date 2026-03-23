import { BrowserRouter, Route, Routes} from 'react-router'
import Header from "./layout/Header"
import Home from "./pages/Home/Home"
import Recipes from "./pages/Recipes/Recipes"
import RecipesDetails from "./pages/RecipesDetails/RecipesDetails"
import UserRecipes from "./pages/UserRecipes/UserRecipes"
import NotFound from './pages/Error/NotFound'

function App() {

  return (
    <div>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/recipes" element={<Recipes/>}></Route>
          <Route path="/recipes/:id" element={<RecipesDetails/>}></Route>
          <Route path="/users/:id" element={<UserRecipes/>}></Route>

          <Route path="*" element={<NotFound/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
