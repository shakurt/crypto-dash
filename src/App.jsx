import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/layout/Header";
import LoadingIndicator from "./components/ui/LoadingIndicator";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

const CoinDetailsPage = lazy(() => import("./pages/CoinDetailsPage"));

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/coin/:id"
          element={
            <Suspense fallback={<LoadingIndicator label="Loading coin page..." />}>
              <CoinDetailsPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default App;
