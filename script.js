// 나이, 체중 입력 받기
const age = parseFloat(ageInput.value);
const weight = parseFloat(weightInput.value);

// 선택된 음료 가져오기
const selectedItems = [
  { itemId: 1, quantity: 2 },
  { itemId: 3, quantity: 1 }
];

// 백엔드 API 호출
const response = await fetch('/api/calculate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ age, weight, selectedItems })
});

const result = await response.json();
console.log('총 카페인:', result.totalIntake, 'mg');
console.log('권장량:', result.limit, 'mg');
console.log('초과 여부:', result.isOverLimit);