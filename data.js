window.SevaData = (() => {
  const specialties = ["Cardiologist","Pediatrician","Orthopedic","Dermatologist","General Physician","Gynecologist","Ophthalmologist","Psychiatrist","ENT Specialist","CP Specialist"];
  const slots = ["9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"];
  const doctors = [
    ["d1","Dr. Aarav Mehta","Cardiologist","12 years","4.9"],["d2","Dr. Ananya Rao","Pediatrician","9 years","4.8"],
    ["d3","Dr. Kabir Singh","Orthopedic","11 years","4.8"],["d4","Dr. Meera Nair","Dermatologist","8 years","4.7"],
    ["d5","Dr. Rohan Kapoor","General Physician","10 years","4.9"],["d6","Dr. Isha Verma","Gynecologist","13 years","4.9"],
    ["d7","Dr. Vivaan Shah","Ophthalmologist","7 years","4.6"],["d8","Dr. Sara Khan","Psychiatrist","10 years","4.8"],
    ["d9","Dr. Neil Joseph","ENT Specialist","8 years","4.7"],["d10","Dr. Priya Das","CP Specialist","6 years","4.6"]
  ].map(([id,name,specialty,experience,rating])=>({id,name,specialty,experience,rating:Number(rating)}));
  const defaultBlood = {"A+":18,"A-":7,"B+":22,"B-":6,"O+":30,"O-":5,"AB+":9,"AB-":4};
  return {specialties,slots,doctors,defaultBlood};
})();