import { useState } from "react";

import MainLayout from "./components/Mainlayout";

import Dashboard from "./pages/Dashboards";
import Organization from "./pages/Organizations";
import MembershipFees from "./pages/MembershipFees";
import BudgetManagement from "./pages/BudgetManagement";
import Liquidation from "./pages/Liquidation";
import Reports from "./pages/Report";
import Settings from "./pages/Settings/settings";
import Calendar from "./pages/Monitoring/calendar";
import auditTrail from "./pages/Reports/audittrail";
import Login from "./pages/login";

import "./styles/dashboard.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("plmun_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [page, setPage] = useState("Dashboard");

  const pages = {
    "Dashboard": Dashboard,
    "Organization": Organization,
    "Organizations": Organization,
    "Membership Fees": MembershipFees,
    "Budget Management": BudgetManagement,
    "Liquidation": Liquidation,
    "Reports": Reports,
    "Settings": Settings,
    "Calendar": Calendar,
    "Audit Trail": auditTrail,
  };

  const handleLoginSuccess = (account) => {
    localStorage.setItem("isLoggedIn", "true");
    if (account) {
      localStorage.setItem("plmun_current_user", JSON.stringify(account));
      setCurrentUser(account);
    }
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("plmun_current_user");
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  if (!isLoggedIn || !currentUser) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  const ActivePage = pages[page];

  return (
    <MainLayout
      activePage={page}
      onPageChange={setPage}
      onLogout={handleLogout}
      currentUser={currentUser}
    >
      {ActivePage ? (
        <ActivePage currentUser={currentUser} />
      ) : (
        <div className="page-placeholder">
          <h1>{page}</h1>
          <p>
            The {page} module is currently under
            development.
          </p>
        </div>
      )}
    </MainLayout>
  );
}