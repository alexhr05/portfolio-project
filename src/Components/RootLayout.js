import React from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";

// Wraps every page. ScrollRestoration scrolls to the top when a new page opens
// and restores the previous scroll position when the user goes back.
function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

export default RootLayout;
