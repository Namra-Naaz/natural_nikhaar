import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // scrolls to top whenever the route changes

  return null; // This component doesn’t render anything
}

export default ScrollToTop;
