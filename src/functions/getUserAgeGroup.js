export default function getUserAgeGroup(showAlert = true) {
  const storedData = sessionStorage.getItem("user_data");
  if (!storedData) {
    if (showAlert) {
      window.alert("User Data not found!");
    }
    return undefined;
  }

  try {
    const userData = JSON.parse(storedData);
    const ageGroup = userData?.age_group;

    if (!ageGroup || ageGroup === "-1") {
      if (showAlert) {
        window.alert("Age group is missing in user data!");
      }
      return undefined;
    }

    if (ageGroup.toLowerCase().startsWith("over")) {
      const number = parseInt(ageGroup.replace(/\D/g, ""), 10);
      return number || undefined;
    }

    const lowerBound = parseInt(ageGroup, 10);
    return isNaN(lowerBound) ? undefined : lowerBound;
  } catch (e) {
    console.error("Invalid user_data in sessionStorage:", e);
    return undefined;
  }
}
