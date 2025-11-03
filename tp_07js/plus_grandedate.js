function plusGrandeDate(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  if (d1 > d2) {
    console.log(`La date la plus récente est : ${d1.toLocaleDateString()}`);
  } else if (d2 > d1) {
    console.log(`La date la plus récente est : ${d2.toLocaleDateString()}`);
  } else {
    console.log("Les deux dates sont identiques.");
  }
}

plusGrandeDate("2024-10-01", "2025-03-15");
