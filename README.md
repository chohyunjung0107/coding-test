# 파피 프론트엔드 코딩테스트

기존 canvas코드와 스크립트에서 dom으로 리팩토링하였습니다.
텍스트 객체를 선택, 이동, 편집할 수 있는 간단한 텍스트 에디터를 Vanilla JavaScript 기반으로 구현하였습니다.

## 구현 기능

### 텍스트 렌더링

- 500 × 500 크기의 작업 영역(Paper) 구성
- 텍스트 데이터를 기반으로 동적 렌더링
- `position: absolute`를 활용한 자유 배치

### 텍스트 선택

- 클릭 시 텍스트 선택
- 선택된 객체에 강조 스타일 적용
- 빈 영역 클릭 시 선택 해제

### 드래그 이동

- `mousedown → mousemove → mouseup` 이벤트를 활용하여 구현
- 마우스 좌표와 객체 좌표 간 Offset 계산
- Document 레벨 이벤트를 사용하여 자연스러운 드래그 처리
- 작업 영역을 벗어나지 않도록 이동 범위 제한

### 텍스트 정렬

- 수평 가운데 정렬
- 수직 가운데 정렬
- 전체 가운데 정렬
- DOM 크기(`offsetWidth`, `offsetHeight`)를 활용한 좌표 계산
- 텍스트 미선택 후 버튼 클릭 시 얼럿

### 텍스트 편집

- 더블클릭 시 편집 모드 진입
- 인라인 텍스트 수정 지원
- 편집 완료 시 데이터 반영 후 재렌더링

### 가로쓰기 / 세로쓰기

- CSS `writing-mode` 활용
- `text-orientation: upright` 적용
- 가로쓰기 ↔ 세로쓰기 전환 지원

---

## 구현 방식

### 상태 기반 렌더링

텍스트 정보를 배열 형태로 관리하고, 상태 변경 시 렌더링 함수를 통해 화면을 갱신하도록 구성하였습니다.

```javascript
const texts = [
  {
    id: 0,
    text: "안녕하세요",
    x: 60,
    y: 80,
    fontSize: 24,
    vertical: false,
  },
];
```

### 이벤트 위임(Event Delegation)

Paper 영역에 이벤트를 위임하여 개별 요소마다 이벤트를 등록하지 않고 처리하도록 구현하였습니다.

- 클릭
- 더블클릭
- 드래그

### 드래그 처리

드래그 시작 시 마우스 위치와 객체 위치 간의 차이(offset)를 저장하고, 이동 중에는 해당 값을 기준으로 좌표를 계산하여 자연스러운 이동이 가능하도록 구현하였습니다.

### 세로쓰기 처리

Canvas 방식의 문자 단위 렌더링 대신 CSS 속성을 활용하여 구현하였습니다.

```css
.vertical {
  writing-mode: vertical-rl;
  text-orientation: upright;
}
```

---

## 고려 사항

- 클릭과 더블클릭 이벤트 충돌 방지
- 편집 중 드래그 동작 방지
- 선택 상태 유지 및 해제 처리
- 작업 영역 외부 이동 제한
- 데이터와 UI 상태 동기화

---

## 기술 스택

- HTML5
- CSS3
- Vanilla JavaScript

---

## 실행 방법

```bash
git clone https://github.com/chohyunjung0107/coding-test.git
cd coding-test
open index.html
```
