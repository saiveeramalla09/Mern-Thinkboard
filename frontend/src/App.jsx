
import { Route, Routes } from "react-router";
import CreatePage from "./pages/CreatePage";
import HomePage from "./pages/HomePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import NoteReadPage from "./pages/NoteReadPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <div
      data-theme="forest"
      className="relative min-h-screen w-full bg-transparent"
    >
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(70%_150%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />

          {/* Read-only note page */}
          <Route path="/note/:id" element={<NoteReadPage />} />

          {/* Existing editing page */}
          <Route path="/note/:id/edit" element={<NoteDetailPage />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
