"use client";

import Box from "@mui/material/Box";
import React, { useEffect } from "react";
import { apiFetch } from "@/app/lib/api";
import { AppBar, Button, Menu, MenuItem, Toolbar } from "@mui/material";
import { useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

export default function TeacherPageLayout() {
  const router = useRouter();
  const [logoImg, setLogoImg] = useState("");
  const [profileImg, setProfileImg] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [name, setName] = useState("");
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleProfileClick = () => {
    router.push("/teacher/profile");
  };

  const handleLogout = () => {
    router.push("/");
  };

  useEffect(() => {
    (async () => {
      await apiFetch("/images/logo.png", {
        method: "GET",
      })
        .then((res) => res.blob())
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          setLogoImg(url);
        });
    })();
  }, []);

  const getUserIdFromToken = () => {
    if (typeof window === "undefined") return null;

    const token = localStorage.getItem("jwt");
    if (!token) return null;

    const payload = jwtDecode(token);
    return payload.sub;
  };

  const [userId] = useState(() => getUserIdFromToken());

  useEffect(() => {
    if (!userId) return;

    const fetchData = async () => {
      try {
        // fetch user
        const userRes = await apiFetch(`/users/${userId}`);
        if (userRes.ok) {
          const data = await userRes.json();
          setName(data.name);
        }

        // fetch image
        const imgRes = await apiFetch(`/users/${userId}/profile-image`);
        if (imgRes.ok) {
          const blob = await imgRes.blob();
          const url = URL.createObjectURL(blob);
          setProfileImg(url);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchData().then(null);
  }, [userId]);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ backgroundColor: "black", height: 60 }}>
        <Toolbar>
          {logoImg && <Image src={logoImg} alt="logo" width={40} height={40} />}
          <Box sx={{ flexGrow: 1 }} />
          {profileImg && (
            <Image src={profileImg} alt="profile" width={40} height={40} />
          )}
          <Button
            onClick={handleClick}
            sx={{ color: "white", textTransform: "none" }}
          >
            {name}
          </Button>
          <ArrowDropDownIcon></ArrowDropDownIcon>
          <Menu
            anchorEl={anchorEl}
            open={anchorEl != null}
            onClose={handleClose}
          >
            <MenuItem onClick={handleProfileClick}>Profile</MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
