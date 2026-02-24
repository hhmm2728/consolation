// script.js

// 1. 제어할 HTML 요소들(부품)을 가져와서 변수에 연결 (Pin 할당과 비슷함)
const worryInput = document.getElementById('worry-input'); // 입력창
const solveBtn = document.getElementById('solve-btn');     // 버튼
const resultDisplay = document.getElementById('result-display'); // 결과창

// 2. 버튼이 클릭되었을 때 실행될 이벤트(인터럽트) 설정
solveBtn.addEventListener('click', function() {
    // 사용자가 입력한 텍스트를 가져옴
    const userText = worryInput.value;

    // 만약 아무것도 입력하지 않았다면 경고 띄우기
    if (userText.trim() === '') {
        alert("먼저 마음속의 고민을 적어주세요.");
        return; // 함수 종료
    }

    // 3. 텍스트 분석 및 명언 매칭 (핵심 로직)
    let answer = "";

    // 키워드에 따라 다른 명언을 출력
    if (userText.includes('돈') || userText.includes('재물') || userText.includes('빚')) {
        answer = "재물은 물과 같아서 고이면 썩고 흐르면 윤택해집니다. 지금의 막힘은 더 큰 물길을 트기 위함일지 모릅니다.";
    } 
    else if (userText.includes('취업') || userText.includes('일') || userText.includes('미래')) {
        answer = "겨울이 깊을수록 봄이 머지않은 법입니다. 만물에는 각자의 때(시기)가 있으니, 조급해하지 말고 내실을 다지세요.";
    } 
    else if (userText.includes('사람') || userText.includes('사랑') || userText.includes('관계')) {
        answer = "음과 양이 부딪혀 만물을 이루듯, 사람 간의 갈등도 서로의 다름을 통해 조화를 찾아가는 과정입니다. 너무 마음 쓰지 마세요.";
    } 
    else {
        // 특정 키워드가 없을 때의 기본 명언
        answer = "운명은 정해진 궤도가 아니라, 매 순간 당신이 내딛는 발걸음이 만들어가는 길입니다. 마음의 중심을 단단히 잡으세요.";
    }

    // 4. 결정된 명언을 결과창 화면에 띄우기 (LCD 출력)
    resultDisplay.innerText = answer;
    
    // (선택) 입력창 비우기
    worryInput.value = '';
});