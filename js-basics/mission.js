// 1단계: 회원 정보 출력
const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

// 2단계: 나이 구분과 기본 요금
let age = Number(ageText);
console.log(typeof ageText, age);

let basefee = 0;
let ageGroup = "";
if (age <= 19) {
  basefee = 40000;
  ageGroup = "청소년";
  console.log(`구분: ${ageGroup} / 기본 요금: ${basefee}원`);
} else if (age >= 20 && age <= 64) {
  basefee = 60000;
  ageGroup = "성인";
  console.log(`구분: ${ageGroup} / 기본 요금: ${basefee}원`);
} else if (age >= 65) {
  basefee = 30000;
  ageGroup = "경로";
  console.log(`구분: ${ageGroup} / 기본 요금: ${basefee}원`);
}

// 3단계: 주말반과 할인
let isWorkDay = "";
switch (day) {
  case "토":
  case "일":
    isWorkDay = "주말";
    basefee += 5000;
    break;

  default:
    isWorkDay = "평일";
}

const label = isMember === true ? "회원" : "비회원";
let totalfee = 0;

if (label === "회원" && hasCoupon === true) {
  totalfee = Math.round(basefee * 0.9);
  totalfee -= 5000;
} else if (label === "회원" && hasCoupon === false) {
  totalfee = Math.round(basefee * 0.9);
} else if (label === "비회원" && hasCoupon === true) {
  totalfee = basefee + 5000;
} else if (label === "비회원" && hasCoupon === false) {
  totalfee = basefee;
}
console.log(`${course} ${isWorkDay}반, ${label} -> 월 수강료: ${totalfee}원`);

// 4단계: 누적 수강료
let total = 0;
let months = 0;
for (let i = 1; i <= 6; i++) {
  total += totalfee;
  months = i;
  console.log(`${months}개월: ${total}원`);
}

total = 0;
months = 0;
while (total < 300000) {
  total += totalfee;
  months += 1;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만원 이상이 됩니다.`);
