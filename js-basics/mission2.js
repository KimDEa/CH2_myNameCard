/**
1	19세 이하 청소년 40,000원 / 20~64세 성인 60,000원 / 65세 이상 경로 30,000원
2	토요일·일요일은 5,000원 추가
3	회원이면 기본 요금과 추가 요금을 합친 금액에 10% 할인 후 반올림
4	회원이면서 쿠폰이 있으면 5,000원 추가 할인
 */

// 5번 문제 (함수를 이용한 요금 규칙 작성.)
let fee = 0;

// 연령별 요금차이 함수 (함수 선언문)
console.log(`호이스트 확인: ${getBaseFee(17)}`);
function getBaseFee(age) {
    age = Number(age);
    if (age <= 19) {
        fee = 40000;
    } else if (age > 20 && age < 64) {
        fee = 60000;
    } else if (age > 65) {
        fee = 30000;
    } else if (Number.isNaN(age)) {
        fee = null;
    }
    return fee
}

// 평일,주말 요금차이 함수 (함수 표현식)
const getWeekendFee = function (day) {
    switch (day) {
        case "토":
        case "일":
            fee += 5000;
            break;

        default:
            fee = fee;
            break;
    }
    return fee;
}
getWeekendFee("토");

// 회원여부, 쿠폰여부 요금차이 함수 (화살표 함수)
const applyDiscount = (fee, isMember, hasCoupon = false) => {
    if (isMember === true) {
        fee = Math.round(fee * 0.9);
        if (hasCoupon === true) {
            fee -= 5000;
        }
    }
    return fee;
};
console.log(`이수영: ${applyDiscount(fee, true, true)}원`);

// 3.
function calcFee(ageText, day, isMember, hasCoupon) {
    getBaseFee(ageText);
    getWeekendFee(day);
    fee = applyDiscount(fee, isMember, hasCoupon = false);
    return fee;
}
console.log(`김칸트: ${calcFee("30", "화", true)}원`);

// 4.
console.log(`정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요."}`);

// 6번 문제 (객체 배열과 콜백으로 명단 처리하기)
// 1.
const members = [
    { name: "이수영", ageText: "17", day: "토", isMember: true, hascoupon: true },
    { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
    { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
    { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
]

// 2.
//console.log(members);
members.push({ name: "정우주", ageText: "abc", day: "월", isMember: false, hasCoupon: false });
//console.log(members);
members.unshift({ name: "한바다", ageText: "8", day: "일", isMember: true, hasCoupon: false });
//console.log(members);

// 3.
console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members[members.length - 1].name}`);

// 4.
var sumSum = 0;
function forEachMember(list, action) {
    let names = [];
    let fees = [];
    let paid = 0;
    for (let i of list) {
        names.push(i.name);
        action(i);
        if (typeof eachFee !== 'number') {
            fees.push("나이를 확인해 주세요.")
            console.log(`${names.at(-1)}: ${fees.at(-1)}`);
        } else {
            fees.push(eachFee);
            console.log(`${names.at(-1)}: ${fees.at(-1)}원`);
            paid += 1
        }
    }
    // 6.
    let sum = 0;
    for (const s of fees) {
        if (typeof s === 'number') {
            sum += s
        }
    }
    console.log(`계산 완료: ${paid}명 / 합계: ${sum.toLocaleString("ko-KR")}원 / 평균: ${Math.round(sum / fees.length)}원`);
    // 7.
    console.log(`박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`);
    // 8.
    console.log(`기존 수강생: ${names.slice(1, 5)}`);
    sumSum = sum;
    return sumSum;
}
forEachMember(members, (m) => {
    eachFee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);
})

// 7번 문제 (센터 정보를 객체로 관리하고 JSON으로 저장하기)
const center = {
    name: "KANT 체육센터",
    phone: "02-123-4567",
    courses: ["수영기초", "아쿠아로빅"],
    memo: "임시 메모",
};

center.phone = "02-765-4321";
delete center.memo;
center.openTime = "06:00";
center.courses.push("필라테스");
center.monthlyTotal = sumSum.toLocaleString("ko-KR")

//console.log(center);

const jsonStr = JSON.stringify(center);
console.log("=== 센터 정보 JSON ===");
console.log(jsonStr);
const saved = JSON.parse(jsonStr);
console.log(typeof jsonStr, typeof saved);
console.log(`${saved.name}, 강좌 ${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}), 이번 달 수강료: ${saved.monthlyTotal}원`);