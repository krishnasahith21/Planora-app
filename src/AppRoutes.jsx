import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./AppLayout";
import { pageRoutes } from "./pageRoutes";

export default function AppRoutes({ darkMode, toggleDarkMode }) {
  return (
    <Routes>
      <Route element={<AppLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}>
        {pageRoutes.map(({ name, path, Page }) =>
          path === "/" ? (
            <Route key={name} index element={<Page />} />
          ) : (
            <Route key={name} path={path.slice(1)} element={<Page />} />
          ),
        )}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
