import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Suspense, lazy } from "react";
// const Dashboard = lazy(() => import("./components/Dashboard"))
const Landing = lazy(() => import("./components/Landing"));
const Dashboard = lazy(() => import("./components/Dashboard"));
function App() {
  //* Suspense API, asynchronous component fetching, asynchronous data fetching
  //! What is this suspense: If a component cannot render yet, it throws a Promise.
  //! Suspense catches it and shows fallback.

  //? Also suspense doesn't catch err so we can use
  //* Here we still need to send backend req for the data fetching and all
  //* using useEffect but not true for Next.js
  return (
    <>
      <BrowserRouter>
        <Appbar />
        <Routes>
          <Route
            path="/dashboard"
            element={
              <ErrorBoundary fallback={<Error />}>
                <Suspense fallback={<div>Loading...</div>}>
                  <Dashboard />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="/"
            element={
              <Suspense falback={<div>Loading...</div>}>
                <Landing />
              </Suspense>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

function Appbar() {
  const navigate = useNavigate();
  return (
    <div style={{ backgroundColor: "black", color: "white" }}>
      Hi this is the Topbar<br></br>
      <button
        onClick={() => {
          navigate("/dashboard");
          // window.location.href = "/";
        }}
      >
        Dashboard
      </button>
      <button
        onClick={() => {
          navigate("/");
          // window.location.href = "/dashboard"
        }}
      >
        Landing
      </button>
    </div>
  );
}
export default App;
