import React, { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import {
  DropDownButton,
  DropDownMenu,
  DropDownMenuItem,
} from "../styledComponents/styledComponents";
import Checkbox from "@mui/material/Checkbox";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";

const MultiSelectDropdownField = ({
  label,
  selectedValues = [],
  options = [],
  onApply,
  sx = {},
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [tempSelection, setTempSelection] = useState([...selectedValues]);

  const isOpen = Boolean(anchorEl);

  const handleOpen = (e) => {
    setTempSelection([...selectedValues]);
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleToggle = (option) => {
    setTempSelection((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleSelectAll = () => {
    setTempSelection([...options]);
  };

  const handleClearAll = () => {
    setTempSelection([]);
  };

  const handleApply = () => {
    onApply(tempSelection);
    handleClose();
  };

  const displayLabel =
    selectedValues.length > 0 ? selectedValues.join(", ") : label;

  return (
    <>
      <DropDownButton
        onClick={handleOpen}
        sx={{ width: "40vw", marginBottom: "40px", ...sx }}
        endIcon={isOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      >
        {displayLabel}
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
        <div style={{ padding: "8px 16px", display: "flex", gap: "8px" }}>
          <Button variant="text" onClick={handleSelectAll}>
            Select All
          </Button>
          <Button variant="text" onClick={handleClearAll}>
            Clear
          </Button>
        </div>

        <Divider />

        {options.map((option) => (
          <DropDownMenuItem key={option} onClick={() => handleToggle(option)}>
            <Checkbox
              checked={tempSelection.includes(option)}
              sx={{ padding: "0 8px 0 0" }}
            />
            {option}
          </DropDownMenuItem>
        ))}

        <Divider />

        <div style={{ padding: "8px 16px" }}>
          <Button variant="contained" fullWidth onClick={handleApply}>
            Apply
          </Button>
        </div>
      </DropDownMenu>
    </>
  );
};

export default MultiSelectDropdownField;
