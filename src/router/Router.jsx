import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "../pages/homePage/homePage";

import SetupPage from "../pages/setupPage/setupPage";
import LoginPage from "../pages/loginPage/loginPage";
import AgeSelectionPage from "../pages/ageSelectionPage/ageSelectionPage";
import SbGamePage from "../pages/sbgamePage/sbgamePage";
import FactCheckerPage from "../pages/sbgamePage/factChecker/factCheckerPage";
import InitialSettingsTeen from "../pages/initialSettingsTeen/initialSettingsTeen";
import Contacts from "../pages/contacts/contacts";
import GameModeSelector from "../pages/gameModeSelector/gameModeSelector";


function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<SetupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/age" element={<AgeSelectionPage />} />
        <Route path="/social" element={<SbGamePage />} />
        <Route path="/social/:type" element={<FactCheckerPage />} />
        <Route path="/settings" element={<InitialSettingsTeen />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/mode-selector" element={<GameModeSelector />} />
      </Routes>
    </Router>
  );
}

export default AppRouter;
