# API 명세서

**기본 URL**: `https://port-0-gdgoc-back-mhg02ro76271c961.sel3.cloudtype.app`

---

## 1. 유저가 파리 잡는데 걸린 시간 저장

### POST /api/time

게임 종료 후 유저가 파리를 잡는데 걸린 시간을 저장합니다.

#### 요청

**Content-Type**: `application/json`

**Body**:
```json
{
  "username": "string",
  "difficulty": "easy" | "medium" | "hard",
  "time": number
}
```

**필드 설명**:
- `username` (string, required): 유저 이름
- `difficulty` (string, required): 난이도 (`easy`, `medium`, `hard` 중 하나)
- `time` (number, required): 파리를 잡는데 걸린 시간 (초 단위)

**요청 예시**:
```json
{
  "username": "player1",
  "difficulty": "medium",
  "time": 45.2
}
```

#### 응답

**성공 응답** (200 OK):
```json
{
  "success": true,
  "message": "Time saved successfully"
}
```

**에러 응답** (400 Bad Request):
```json
{
  "success": false,
  "message": "Invalid request data",
  "error": "Username, difficulty, and time are required"
}
```

**에러 응답** (400 Bad Request - 유효하지 않은 난이도):
```json
{
  "success": false,
  "message": "Invalid difficulty",
  "error": "Difficulty must be 'easy', 'medium', or 'hard'"
}
```

---

## 2. 난이도 별 현재 랭킹 불러오기

### GET /api/ranking/:difficulty

특정 난이도의 랭킹을 조회합니다. 상위 5위까지만 반환됩니다.

#### 요청

**Path Parameters**:
- `difficulty` (string, required): 난이도 (`easy`, `medium`, `hard` 중 하나)

**요청 예시**:
```
GET /api/ranking/medium
GET /api/ranking/easy
GET /api/ranking/hard
```

#### 응답

**성공 응답** (200 OK):
```json
[
  {
    "username": "player1",
    "time": 30.5,
    "rank": 1
  },
  {
    "username": "player2",
    "time": 35.2,
    "rank": 2
  },
  {
    "username": "player3",
    "time": 40.1,
    "rank": 3
  },
  {
    "username": "player4",
    "time": 42.8,
    "rank": 4
  },
  {
    "username": "player5",
    "time": 45.3,
    "rank": 5
  }
]
```

**응답 필드 설명**:
- `username` (string): 유저 이름
- `time` (number): 파리를 잡는데 걸린 시간 (초 단위, 숫자가 낮을수록 빠른 시간)
- `rank` (number): 랭킹 순위 (1위부터 5위까지)

**정렬 기준**:
- 시간이 짧을수록(빠를수록) 높은 순위
- 동점일 경우 먼저 기록한 유저가 더 높은 순위

**데이터가 부족한 경우** (200 OK):
```json
[
  {
    "username": "player1",
    "time": 30.5,
    "rank": 1
  }
]
```
- 등록된 기록이 5개 미만이면 있는 만큼만 반환됩니다.

**에러 응답** (400 Bad Request - 유효하지 않은 난이도):
```json
{
  "success": false,
  "message": "Invalid difficulty",
  "error": "Difficulty must be 'easy', 'medium', or 'hard'"
}
```

---

## 공통 사항

### 난이도 값
- `easy`: 쉬운 난이도
- `medium`: 중간 난이도
- `hard`: 어려운 난이도

### 시간 형식
- 초 단위 숫자 (소수점 포함 가능)
- 예: `45.2` (45.2초)

### 정렬 규칙
- 랭킹은 시간이 짧을수록(빠를수록) 높은 순위
- 동점일 경우 먼저 기록한 유저가 더 높은 순위

---

## API 사용 예시

### 1. 시간 저장하기
```bash
curl -X POST https://port-0-gdgoc-back-mhg02ro76271c961.sel3.cloudtype.app/api/time \
  -H "Content-Type: application/json" \
  -d '{
    "username": "player1",
    "difficulty": "medium",
    "time": 45.2
  }'
```

### 2. 랭킹 조회하기
```bash
curl -X GET https://port-0-gdgoc-back-mhg02ro76271c961.sel3.cloudtype.app/api/ranking/medium
```

### 3. JavaScript/Fetch 예시
```javascript
// 시간 저장
const saveTime = async (username, difficulty, time) => {
  const response = await fetch('https://port-0-gdgoc-back-mhg02ro76271c961.sel3.cloudtype.app/api/time', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, difficulty, time }),
  });
  return response.json();
};

// 랭킹 조회
const getRanking = async (difficulty) => {
  const response = await fetch(`https://port-0-gdgoc-back-mhg02ro76271c961.sel3.cloudtype.app/api/ranking/${difficulty}`);
  return response.json();
};
```

