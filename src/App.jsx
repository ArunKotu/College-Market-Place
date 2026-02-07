import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ItemsPage from "./pages/ItemsPage";
import ProductPage from "./pages/ProductPage";
import PostItemPage from "./pages/PostItemPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/post" element={<PostItemPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
