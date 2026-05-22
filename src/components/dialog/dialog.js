import React from "react";
import {
  Dialog as MuiDialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";

export default function Dialog({
  open,
  title,
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
}) {
  const { t } = useTranslation();

  const dialogTitleText = title ?? t("setup.dialog_title");
  const dialogMessageText = message ?? t("setup.dialog_message");
  const dialogConfirmText = confirmText ?? t("setup.dialog_confirm");
  const dialogCancelText = cancelText ?? t("setup.dialog_cancel");

  return (
    <MuiDialog open={open} onClose={onCancel}>
      {dialogTitleText && <DialogTitle>{dialogTitleText}</DialogTitle>}
      <DialogContent>
        <Typography>{dialogMessageText}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} color="primary">
          {dialogCancelText}
        </Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          {dialogConfirmText}
        </Button>
      </DialogActions>
    </MuiDialog>
  );
}
