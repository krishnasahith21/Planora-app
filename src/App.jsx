import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import { AppUiProvider } from "./ui/AppUi";
import usePersistentState from "./hooks/usePersistentState";
import { pathForPage } from "./pageRoutes";

function App() {
  const navigate = useNavigate();
  const [plannerPrompt, setPlannerPrompt] = useState("");
  const [darkMode, setDarkMode] = usePersistentState("planora-dark-mode", false);
  const [catalogSearch, setCatalogSearch] = useState(null);
  const navigateTo = useCallback(
    (page) => navigate(pathForPage(page)),
    [navigate],
  );

  return (
    <AppUiProvider
      navigateTo={navigateTo}
      plannerPrompt={plannerPrompt}
      setPlannerPrompt={setPlannerPrompt}
      catalogSearch={catalogSearch}
      setCatalogSearch={setCatalogSearch}
    >
      <AppRoutes
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode((current) => !current)}
      />
    </AppUiProvider>
  );
}

export default App;
