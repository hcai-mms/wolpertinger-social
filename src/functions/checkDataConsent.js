import i18next from "i18next";

export default function checkDataConsent() {
  const dataConsent = sessionStorage.getItem("data_consent") === "true";
  const dataConsentErrorText = i18next.t("setup.data_consent_error");
  if (!dataConsent) {
    window.alert(dataConsentErrorText);
    return false;
  }
  return dataConsent;
}
