"use client";

import Box from "@mui/material/Box";
import { useEffect } from "react";
import { apiFetch } from "@/app/lib/api";

export default function Dashboard() {
  useEffect(() => {
    (async () => {
      try {
        const res = await apiFetch("/users", {
          method: "GET",
        });

        if (!res.ok) {
          const errorText = await res.text();
          alert("Login timeout!");
          console.error("API error:", res.status, errorText);
        }
      } catch (error) {
        console.error("Fetch failed:", error);
      }
    })();
  }, []);

  return <Box></Box>;
}
