import { useRouter } from "next/router";
import { useState, useEffect, use } from "react";
import { useAtom } from "jotai";
import { favouritesAtom, searchHistoryAtom } from "../store";
import { getFavourites, getHistory } from "@/lib/userData";
import { isAuthenticated } from "@/lib/authenticate";

const PUBLIC_PATHS = ["/register", "/login"];

export default function RouteGuard(props) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [favourites, setFavourites] = useAtom(favouritesAtom);
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);

  async function updateAtoms() {
    setFavourites(await getFavourites());
    setSearchHistory(await getHistory());
  }

  useEffect(() => {
    // on initial load - run auth check
    authCheck(router.pathname);

    // on route change complete - run auth check
    router.events.on("routeChangeComplete", authCheck);

    // unsubscribe from events in useEffect return function
    return () => {
      router.events.off("routeChangeComplete", authCheck);
    };
  }, []);

  async function authCheck(url) {
    const path = url.split("?")[0];

    const loggedIn = isAuthenticated();

    if (!loggedIn && !PUBLIC_PATHS.includes(path)) {
      setAuthorized(false);
      if (router.pathname !== "/login") {
        router.replace("/login");
      }
      return;
    }

    setAuthorized(true);

    if (loggedIn) {
      try {
        await updateAtoms();
      } catch (err) {
        console.error("Failed to update atoms:", err);
      }
    }
  }

  return <>{authorized && props.children}</>;
}
