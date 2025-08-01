import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from "./pages/Hero";
import Questions from "./pages/Questions";
import Dashboard from "./pages/Dashboard";
import Overview from "./pages/dashboard/Overview";
import GeneratePaper from "./pages/dashboard/GeneratePaper";
import Usage from "./pages/dashboard/Usage";
import PreviousPapers from "./pages/dashboard/PreviousPapers";
import ProfileSettings from "./pages/dashboard/ProfileSettings";
import NotFound from "./pages/NotFound";
import SignInPage from "./pages/SignIn";
import SignUpPage from "./pages/SignUp";


function App() {
  return (
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route
            path="/Dashboard"
            element={
              <>
                <SignedIn>
                  <Dashboard />
                </SignedIn>
                <SignedOut>
                  <RedirectToSignIn />
                </SignedOut>
              </>
            }
          >
            <Route index element={<Overview />} />
            <Route path="generate" element={<GeneratePaper />} />
            <Route path="usage" element={<Usage />} />
            <Route path="papers" element={<PreviousPapers />} />
            <Route path="settings" element={<ProfileSettings />} />

          </Route>

          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ClerkProvider>
  );
}

export default App;
