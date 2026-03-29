"use client";

import Box from "@mui/material/Box";
import { useEffect } from "react";
import { apiFetch } from "@/app/lib/api";

export default function Dashboard() {
  useEffect(() => {
    (async () => {
      await apiFetch("/users", {
        method: "GET",
      });
    })();
  }, []);

  return <Box></Box>;
}
