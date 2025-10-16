import React, { useContext, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import News from "./pages/News";
import { ThemeContext } from "./context/ThemeContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [articles, setArticles] = useState([]);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <Navbar setArticles={setArticles} />
      <Routes>
        <Route
          path="/"
          element={
            <News
              category="general"
              articles={articles}
              setArticles={setArticles}
            />
          }
        ></Route>
        <Route
          path="/business"
          element={
            <News
              category="business"
              articles={articles}
              setArticles={setArticles}
            />
          }
        ></Route>
        <Route
          path="/entertainment"
          element={
            <News
              category="entertainment"
              articles={articles}
              setArticles={setArticles}
            />
          }
        ></Route>
        <Route
          path="/general"
          element={
            <News
              category="general"
              articles={articles}
              setArticles={setArticles}
            />
          }
        ></Route>
        <Route
          path="/health"
          element={
            <News
              category="health"
              articles={articles}
              setArticles={setArticles}
            />
          }
        ></Route>
        <Route
          path="/science"
          element={
            <News
              category="science"
              articles={articles}
              setArticles={setArticles}
            />
          }
        ></Route>
        <Route
          path="/sports"
          element={
            <News
              category="sports"
              articles={articles}
              setArticles={setArticles}
            />
          }
        ></Route>
        <Route
          path="/technology"
          element={
            <News
              category="technology"
              articles={articles}
              setArticles={setArticles}
            />
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
