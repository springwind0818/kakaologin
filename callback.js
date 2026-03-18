
const urlParams = new URLSearchParams(window.location.search);
const code = urlParams.get("code");
const resultText = document.getElementById('result-text');

if (code) {
    resultText.innerText = "인가 코드 발급 성공! 토큰으로 교환합니다...\n\n코드: " + code;
    
    // 카카오 서버에 토큰 요청
    fetch('https://kauth.kakao.com/oauth/token', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
        },
        body: `grant_type=authorization_code&client_id=${REST_API_KEY}&redirect_uri=${REDIRECT_URI}&code=${code}`
    })
    .then(response => response.json())
    .then(data => {
        console.log("카카오 응답 데이터:", data);
        
        if (data.access_token) {
            resultText.innerText += "\n\n🎉 진짜 출입증(Access Token) 발급 성공!\n\n토큰: " + data.access_token;
        } else {
            resultText.innerText += "\n\n❌ 토큰 발급 실패: " + JSON.stringify(data);
        }
    })
    .catch(error => {
        console.error("통신 에러 발생:", error);
    });

} else {
    resultText.innerText = "인가 코드를 찾을 수 없습니다.";
}