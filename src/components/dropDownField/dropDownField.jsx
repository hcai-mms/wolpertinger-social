import React, { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import {
  DropDownButton,
  DropDownMenu,
  DropDownMenuItem,
} from "../styledComponents/styledComponents";

const DropdownField = ({ label, value, options, onSelect, sx = {} }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const isOpen = Boolean(anchorEl);

  const handleOpen = (e) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <DropDownButton
        onClick={handleOpen}
        sx={{ width: "40vw", marginBottom: "60px", ...sx }}
        endIcon={isOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      >
        {value || label}
      </DropDownButton>

      <DropDownMenu
        anchorEl={anchorEl}
        open={isOpen}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        disableScrollLock
        keepMounted
        marginThreshold={0}
        slotProps={{
          paper: {
            sx: {
              width: "40vw !important",
              backgroundColor: "#101010 !important",
              maxHeight: "60vh !important",
            },
          },
        }}
      >
        {options.map((option) => (
          <DropDownMenuItem
            key={option}
            onClick={() => {
              onSelect(option);
              handleClose();
            }}
          >
            {option}
          </DropDownMenuItem>
        ))}
      </DropDownMenu>
    </>
  );
};

export default DropdownField;
