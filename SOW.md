# 골프장 주변 맛집 정보 서비스 모바일 애플리케이션 작업명세서 (SOW)

## 1. 프로젝트 개요

### 프로젝트명

**골프미식 (GolfGourmet) - 가칭**

### 프로젝트 목적

본 프로젝트는 대한민국 전국 골프장을 이용하는 골퍼들에게 골프장 주변의 맛집 정보를 제공하고, 사용자 간 후기를 공유할 수 있는 커뮤니티 플랫폼을 구축하는 것을 목표로 합니다. 골프 라운딩 전후 식사 장소 선택에 어려움을 겪는 골퍼들의 불편함을 해소하고, 검증된 맛집 정보를 통해 더 나은 골프 경험을 제공하고자 합니다.

### 타겟 사용자

대한민국 내 골프를 즐기는 20대 후반에서 60대까지의 남녀 골퍼로, 특히 새로운 골프장을 방문하거나 라운딩 전후 식사 장소를 찾는 사용자들을 주요 대상으로 합니다.

### 개발 플랫폼

**Android** (최소 지원 버전: Android 8.0 Oreo 이상)

## 2. 프로젝트 범위

### 2.1 포함 범위 (In-Scope)

본 프로젝트의 1차 개발 범위는 MVP(Minimum Viable Product) 형태로, 서비스의 핵심 가치를 검증할 수 있는 최소한의 기능에 집중합니다. 전국 골프장 데이터베이스 구축, 골프장 주변 맛집 정보 제공, 사용자 리뷰 시스템, 그리고 기본적인 회원 관리 기능이 이에 해당합니다.

### 2.2 제외 범위 (Out-of-Scope)

iOS 버전 개발, 골프장 예약 연동 기능, 결제 시스템, AI 기반 개인화 추천, 소셜 미디어 연동, 그리고 광고 플랫폼 연동은 2차 개발 또는 유료 모델 전환 시 추가될 예정입니다.

## 3. 기능 요구사항

### 3.1 핵심 기능 (MVP)

#### 3.1.1 회원 관리 시스템

회원 관리 시스템은 사용자가 서비스를 이용하기 위한 기본적인 인증 및 프로필 관리 기능을 제공합니다.

| 기능        | 상세 설명                       | 우선순위 |
| ----------- | ------------------------------- | -------- |
| 회원가입    | 이메일 기반 가입                | 상       |
| 소셜 로그인 | 카카오, 네이버, 구글 OAuth 연동 | 상       |
| 프로필 관리 | 닉네임, 프로필 이미지 설정      | 상       |

#### 3.1.2 골프장 정보 서비스

전국 약 500여 개의 골프장 정보를 데이터베이스화하여 사용자에게 제공합니다.

| 기능            | 상세 설명                          | 우선순위 |
| --------------- | ---------------------------------- | -------- |
| 골프장 목록     | 지역별/가나다순 골프장 리스트 표시 | 상       |
| 골프장 검색     | 이름, 지역 기반 검색 기능          | 상       |
| 골프장 상세정보 | 주소, 연락처, 홈페이지, 코스 정보  | 상       |

#### 3.1.3 맛집 정보 서비스

본 서비스의 핵심 기능으로, 각 골프장 주변의 맛집 정보를 체계적으로 제공합니다.

| 기능           | 상세 설명                                      | 우선순위 |
| -------------- | ---------------------------------------------- | -------- |
| 맛집 목록      | 골프장 기준 반경별 맛집 리스트 (5km/10km/15km) | 상       |
| 맛집 검색      | 음식 종류, 가격대, 거리 기반 필터링            | 상       |
| 맛집 상세정보  | 메뉴, 가격, 영업시간, 주차 정보, 사진          | 상       |
| 맛집 지도 보기 | 골프장과 맛집 간 거리 및 경로 표시             | 상       |

#### 3.1.4 리뷰 및 평점 시스템

사용자 참여를 통한 콘텐츠 생성의 핵심 기능입니다.

| 기능           | 상세 설명                         | 우선순위 |
| -------------- | --------------------------------- | -------- |
| 맛집 리뷰 작성 | 별점(5점), 텍스트, 사진(최대 5장) | 상       |
| 리뷰 조회      | 최신순/평점순/공감순 정렬         | 상       |
| 리뷰 공감      | 다른 사용자 리뷰에 공감 표시      | 상       |
| 내 리뷰 관리   | 작성한 리뷰 수정/삭제             | 상       |

#### 3.1.5 홈 및 탐색 기능

앱 진입 시 사용자에게 가장 먼저 보여지는 화면으로, 현재 위치 기반의 주변 골프장 및 인기 맛집을 노출합니다.

| 기능           | 상세 설명                        | 우선순위 |
| -------------- | -------------------------------- | -------- |
| 위치 기반 추천 | GPS 기반 주변 골프장/맛집 표시   | 상       |
| 인기 맛집      | 리뷰 수/평점 기반 인기 맛집 노출 | 중       |

### 3.2 부가 기능 (2차 개발 예정)

- 골프장 실시간 날씨 정보 연동
- 맛집 예약 기능 (전화 연결 또는 외부 예약 서비스 연동)
- 골프 모임/번개 기능
- 맛집 쿠폰/할인 정보 제공
- 골프장-맛집 코스 추천 (AI 기반)
- 프리미엄 회원 전용 기능

## 4. 비기능 요구사항

### 4.1 성능 요구사항

- 앱 초기 실행 시간: 3초 이내
- 목록 화면의 데이터 로딩: 2초 이내
- 지도 렌더링: 3초 이내 (4G/LTE 환경)

### 4.2 보안 요구사항

- 모든 통신은 HTTPS(TLS 1.2 이상)를 통해 암호화
- 비밀번호는 단방향 해시 알고리즘(bcrypt 권장)으로 암호화
- JWT 기반의 인증 토큰을 사용하여 세션 관리
- 개인정보보호법 및 정보통신망법 준수

### 4.3 확장성 요구사항

- 초기 예상 사용자 1만 명에서 10만 명 이상으로 확장 가능한 아키텍처
- 클라우드 기반 서버 인프라(AWS 또는 GCP)를 활용한 자동 스케일링

### 4.4 가용성 요구사항

- 서비스 가용성 99.5% 이상
- 서버 장애 발생 시 자동 복구 시스템
- 데이터베이스 일일 자동 백업

## 5. 기술 스택

### 5.1 클라이언트 (Android)

- 개발 언어: Kotlin
- 최소 SDK: API 26 (Android 8.0)
- 타겟 SDK: API 34 (Android 14)
- 아키텍처: MVVM + Clean Architecture
- DI: Hilt
- 비동기 처리: Coroutines + Flow
- 네트워킹: Retrofit2 + OkHttp
- 이미지 로딩: Coil
- 로컬 DB: Room
- 지도: Kakao Maps SDK

### 5.2 서버 (Backend)

- 개발 언어: Java 17 / Spring Boot 3.x
- 데이터베이스: MySQL (주 DB)
- 파일 스토리지: AWS S3
- 인증: JWT + OAuth 2.0

### 5.3 인프라

- 클라우드: AWS (EC2, RDS, S3, CloudFront)

## 6. 데이터베이스 설계 ⭐⭐⭐

> **이 섹션은 3.1 기능 요구사항의 모든 기능을 지원하도록 매우 상세하게 설계되었습니다.**

### 6.1 ERD 개요

주요 엔티티 간의 관계를 다음과 같이 정의합니다:

```
[User] 1 --- N [Review]
[User] 1 --- N [ReviewLikes] 
[User] 1 --- N [Favorites]
[User] 1 --- N [SearchHistory]
[User] 1 --- N [RefreshTokens]
[GolfCourse] 1 --- N [Review]
[GolfCourse] 1 --- N [Restaurant] (지역 기반 연결)
[Restaurant] 1 --- N [Review]
[Restaurant] 1 --- N [RestaurantImage]
[Review] 1 --- N [ReviewImage]
[Review] 1 --- N [ReviewLikes]
```

### 6.2 주요 테이블 명세

#### Users (사용자) 테이블

*기능 요구사항 3.1.1 회원 관리 시스템 지원*

| 컬럼명            | 타입                                                             | 설명                                     |
| ----------------- | ---------------------------------------------------------------- | ---------------------------------------- |
| id                | BIGINT (PK, AUTO_INCREMENT)                                      | 사용자 고유 ID                           |
| email             | VARCHAR(100), UNIQUE, NOT NULL                                   | 이메일 (소셜 로그인 시에도 필수)         |
| password_hash     | VARCHAR(255), NULL                                               | 암호화된 비밀번호 (소셜 로그인은 NULL)   |
| nickname          | VARCHAR(30), UNIQUE, NOT NULL                                    | 닉네임                                   |
| profile_image_url | VARCHAR(500), NULL                                               | 프로필 이미지 URL                        |
| provider          | VARCHAR(20), NOT NULL, DEFAULT 'local'                           | 로그인 제공자 (local/kakao/naver/google) |
| provider_id       | VARCHAR(100), NULL                                               | 소셜 로그인 제공자의 사용자 ID           |
| is_active         | BOOLEAN, DEFAULT TRUE                                            | 계정 활성화 여부                         |
| created_at        | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP                             | 가입일시                                 |
| updated_at        | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 수정일시                                 |
| last_login_at     | TIMESTAMP, NULL                                                  | 마지막 로그인 일시                       |

**인덱스:**

- INDEX idx_email (email)
- INDEX idx_provider_id (provider, provider_id)

#### GolfCourses (골프장) 테이블

*기능 요구사항 3.1.2 골프장 정보 서비스 지원*

| 컬럼명         | 타입                                                             | 설명                         |
| -------------- | ---------------------------------------------------------------- | ---------------------------- |
| id             | BIGINT (PK, AUTO_INCREMENT)                                      | 골프장 고유 ID               |
| name           | VARCHAR(100), NOT NULL                                           | 골프장명                     |
| address        | VARCHAR(300), NOT NULL                                           | 주소                         |
| address_detail | VARCHAR(200), NULL                                               | 상세 주소                    |
| region_code    | VARCHAR(10), NOT NULL                                            | 지역 코드 (시도 코드)        |
| region_name    | VARCHAR(50), NOT NULL                                            | 지역명 (서울, 경기, 강원 등) |
| latitude       | DECIMAL(10,8), NOT NULL                                          | 위도                         |
| longitude      | DECIMAL(11,8), NOT NULL                                          | 경도                         |
| phone          | VARCHAR(20), NULL                                                | 연락처                       |
| website        | VARCHAR(300), NULL                                               | 홈페이지 URL                 |
| course_type    | VARCHAR(20), NULL                                                | 코스 유형 (퍼블릭/멤버십)    |
| hole_count     | INT, DEFAULT 18                                                  | 홀 수                        |
| description    | TEXT, NULL                                                       | 골프장 설명                  |
| facilities     | TEXT, NULL                                                       | 부대시설 정보 (JSON 형태)    |
| avg_rating     | DECIMAL(3,2), DEFAULT 0.00                                       | 평균 평점 (0.00 ~ 5.00)      |
| review_count   | INT, DEFAULT 0                                                   | 리뷰 수                      |
| view_count     | INT, DEFAULT 0                                                   | 조회 수                      |
| is_active      | BOOLEAN, DEFAULT TRUE                                            | 노출 여부                    |
| created_at     | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP                             | 등록일시                     |
| updated_at     | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 수정일시                     |

**인덱스:**

- INDEX idx_region (region_code)
- INDEX idx_name (name)
- INDEX idx_location (latitude, longitude)
- INDEX idx_rating (avg_rating DESC, review_count DESC)

#### Restaurants (맛집) 테이블

*기능 요구사항 3.1.3 맛집 정보 서비스 지원*

| 컬럼명                    | 타입                                                             | 설명                                        |
| ------------------------- | ---------------------------------------------------------------- | ------------------------------------------- |
| id                        | BIGINT (PK, AUTO_INCREMENT)                                      | 맛집 고유 ID                                |
| golf_course_id            | BIGINT, NULL, FK → GolfCourses.id                               | 연관 골프장 ID (NULL 가능)                  |
| name                      | VARCHAR(100), NOT NULL                                           | 상호명                                      |
| address                   | VARCHAR(300), NOT NULL                                           | 주소                                        |
| address_detail            | VARCHAR(200), NULL                                               | 상세 주소                                   |
| latitude                  | DECIMAL(10,8), NOT NULL                                          | 위도                                        |
| longitude                 | DECIMAL(11,8), NOT NULL                                          | 경도                                        |
| phone                     | VARCHAR(20), NULL                                                | 연락처                                      |
| category                  | VARCHAR(50), NOT NULL                                            | 음식 카테고리 (한식/중식/일식/양식/카페 등) |
| sub_category              | VARCHAR(50), NULL                                                | 세부 카테고리 (삼겹살/스테이크 등)          |
| price_range               | VARCHAR(20), NOT NULL                                            | 가격대 (저가/중가/고가/특가)                |
| price_avg                 | INT, NULL                                                        | 평균 가격 (원)                              |
| business_hours            | TEXT, NULL                                                       | 영업시간 (JSON 형태 - 요일별 영업시간)      |
| holiday                   | VARCHAR(100), NULL                                               | 휴무일                                      |
| parking_info              | VARCHAR(200), NULL                                               | 주차 정보                                   |
| menu_info                 | TEXT, NULL                                                       | 메뉴 정보 (JSON 형태)                       |
| description               | TEXT, NULL                                                       | 맛집 소개                                   |
| avg_rating                | DECIMAL(3,2), DEFAULT 0.00                                       | 평균 평점                                   |
| review_count              | INT, DEFAULT 0                                                   | 리뷰 수                                     |
| like_count                | INT, DEFAULT 0                                                   | 즐겨찾기 수                                 |
| view_count                | INT, DEFAULT 0                                                   | 조회 수                                     |
| distance_from_golf_course | DECIMAL(5,2), NULL                                               | 골프장으로부터 거리 (km)                    |
| source                    | VARCHAR(20), DEFAULT 'admin'                                     | 데이터 출처 (admin/user)                    |
| is_verified               | BOOLEAN, DEFAULT FALSE                                           | 관리자 검증 여부                            |
| is_active                 | BOOLEAN, DEFAULT TRUE                                            | 노출 여부                                   |
| created_at                | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP                             | 등록일시                                    |
| updated_at                | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 수정일시                                    |

**인덱스:**

- INDEX idx_golf_course (golf_course_id)
- INDEX idx_category (category)
- INDEX idx_price_range (price_range)
- INDEX idx_location (latitude, longitude)
- INDEX idx_rating (avg_rating DESC, review_count DESC)
- INDEX idx_distance (golf_course_id, distance_from_golf_course)

#### RestaurantImages (맛집 이미지) 테이블

*기능 요구사항 3.1.3 맛집 상세정보의 사진 지원*

| 컬럼명        | 타입                                   | 설명                                               |
| ------------- | -------------------------------------- | -------------------------------------------------- |
| id            | BIGINT (PK, AUTO_INCREMENT)            | 이미지 고유 ID                                     |
| restaurant_id | BIGINT, NOT NULL, FK → Restaurants.id | 맛집 ID                                            |
| image_url     | VARCHAR(500), NOT NULL                 | 이미지 URL                                         |
| image_type    | VARCHAR(20), DEFAULT 'general'         | 이미지 유형 (thumbnail/interior/food/menu/general) |
| display_order | INT, DEFAULT 0                         | 노출 순서                                          |
| uploaded_by   | BIGINT, NULL, FK → Users.id           | 업로드한 사용자 ID                                 |
| created_at    | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP   | 등록일시                                           |

**인덱스:**

- INDEX idx_restaurant (restaurant_id, display_order)
- INDEX idx_type (restaurant_id, image_type)

#### Reviews (리뷰) 테이블

*기능 요구사항 3.1.4 리뷰 및 평점 시스템 지원*

| 컬럼명       | 타입                                                             | 설명                               |
| ------------ | ---------------------------------------------------------------- | ---------------------------------- |
| id           | BIGINT (PK, AUTO_INCREMENT)                                      | 리뷰 고유 ID                       |
| user_id      | BIGINT, NOT NULL, FK → Users.id                                 | 작성자 ID                          |
| target_type  | VARCHAR(20), NOT NULL                                            | 대상 유형 (golf_course/restaurant) |
| target_id    | BIGINT, NOT NULL                                                 | 대상 ID                            |
| rating       | INT, NOT NULL                                                    | 별점 (1~5)                         |
| content      | TEXT, NOT NULL                                                   | 리뷰 내용                          |
| visit_date   | DATE, NULL                                                       | 방문 날짜                          |
| like_count   | INT, DEFAULT 0                                                   | 공감 수                            |
| report_count | INT, DEFAULT 0                                                   | 신고 수                            |
| is_blocked   | BOOLEAN, DEFAULT FALSE                                           | 차단 여부 (신고 누적 시)           |
| created_at   | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP                             | 작성일시                           |
| updated_at   | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 수정일시                           |

**인덱스 및 제약조건:**

- INDEX idx_target (target_type, target_id, created_at DESC)
- INDEX idx_user (user_id, created_at DESC)
- INDEX idx_rating (target_type, target_id, rating DESC)
- INDEX idx_like (target_type, target_id, like_count DESC)
- UNIQUE KEY unique_user_target (user_id, target_type, target_id): 사용자당 동일 대상에 1개 리뷰만 작성 가능

#### ReviewImages (리뷰 이미지) 테이블

*기능 요구사항 3.1.4 리뷰 작성 시 사진(최대 5장) 지원*

| 컬럼명        | 타입                                 | 설명            |
| ------------- | ------------------------------------ | --------------- |
| id            | BIGINT (PK, AUTO_INCREMENT)          | 이미지 고유 ID  |
| review_id     | BIGINT, NOT NULL, FK → Reviews.id   | 리뷰 ID         |
| image_url     | VARCHAR(500), NOT NULL               | 이미지 URL      |
| display_order | INT, DEFAULT 0                       | 노출 순서 (1~5) |
| created_at    | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP | 등록일시        |

**인덱스:**

- INDEX idx_review (review_id, display_order)

#### ReviewLikes (리뷰 공감) 테이블

*기능 요구사항 3.1.4 리뷰 공감 기능 지원*

| 컬럼명     | 타입                                 | 설명             |
| ---------- | ------------------------------------ | ---------------- |
| id         | BIGINT (PK, AUTO_INCREMENT)          | 공감 고유 ID     |
| review_id  | BIGINT, NOT NULL, FK → Reviews.id   | 리뷰 ID          |
| user_id    | BIGINT, NOT NULL, FK → Users.id     | 공감한 사용자 ID |
| created_at | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP | 공감 일시        |

**인덱스 및 제약조건:**

- UNIQUE KEY unique_review_like (review_id, user_id): 사용자당 동일 리뷰에 1회만 공감 가능
- INDEX idx_review (review_id)
- INDEX idx_user (user_id)

#### Favorites (즐겨찾기) 테이블

*사용자가 맛집을 즐겨찾기할 수 있는 기능 지원*

| 컬럼명      | 타입                                 | 설명                               |
| ----------- | ------------------------------------ | ---------------------------------- |
| id          | BIGINT (PK, AUTO_INCREMENT)          | 즐겨찾기 고유 ID                   |
| user_id     | BIGINT, NOT NULL, FK → Users.id     | 사용자 ID                          |
| target_type | VARCHAR(20), NOT NULL                | 대상 유형 (golf_course/restaurant) |
| target_id   | BIGINT, NOT NULL                     | 대상 ID                            |
| created_at  | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP | 등록일시                           |

**인덱스 및 제약조건:**

- UNIQUE KEY unique_favorite (user_id, target_type, target_id): 중복 방지
- INDEX idx_user (user_id, created_at DESC)

#### SearchHistory (검색 기록) 테이블

*사용자의 검색 이력 저장*

| 컬럼명         | 타입                                 | 설명                               |
| -------------- | ------------------------------------ | ---------------------------------- |
| id             | BIGINT (PK, AUTO_INCREMENT)          | 검색 기록 고유 ID                  |
| user_id        | BIGINT, NOT NULL, FK → Users.id     | 사용자 ID                          |
| search_type    | VARCHAR(20), NOT NULL                | 검색 유형 (golf_course/restaurant) |
| search_keyword | VARCHAR(100), NOT NULL               | 검색 키워드                        |
| created_at     | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP | 검색일시                           |

**인덱스:**

- INDEX idx_user (user_id, created_at DESC)

#### RefreshTokens (리프레시 토큰) 테이블

*JWT 토큰 갱신을 위한 리프레시 토큰 관리*

| 컬럼명     | 타입                                 | 설명          |
| ---------- | ------------------------------------ | ------------- |
| id         | BIGINT (PK, AUTO_INCREMENT)          | 토큰 고유 ID  |
| user_id    | BIGINT, NOT NULL, FK → Users.id     | 사용자 ID     |
| token      | VARCHAR(500), NOT NULL, UNIQUE       | 리프레시 토큰 |
| expires_at | TIMESTAMP, NOT NULL                  | 만료일시      |
| created_at | TIMESTAMP, DEFAULT CURRENT_TIMESTAMP | 발급일시      |

**인덱스:**

- INDEX idx_user (user_id)
- INDEX idx_token (token)

### 6.3 데이터베이스 관계 요약

- Users 1:N Reviews (한 사용자는 여러 리뷰 작성 가능)
- Users 1:N ReviewLikes (한 사용자는 여러 리뷰에 공감 가능)
- Users 1:N Favorites (한 사용자는 여러 즐겨찾기 가능)
- GolfCourses 1:N Restaurants (한 골프장 주변에 여러 맛집)
- GolfCourses 1:N Reviews (한 골프장에 여러 리뷰)
- Restaurants 1:N Reviews (한 맛집에 여러 리뷰)
- Restaurants 1:N RestaurantImages (한 맛집에 여러 이미지)
- Reviews 1:N ReviewImages (한 리뷰에 최대 5개 이미지)
- Reviews 1:N ReviewLikes (한 리뷰에 여러 사용자 공감)

## 7. API 설계 ⭐⭐⭐

> **이 섹션은 3.1 기능 요구사항의 모든 기능을 지원하도록 매우 상세하게 설계되었습니다.**

### 7.1 인증 API (Authentication)

*기능 요구사항 3.1.1 회원 관리 시스템 지원*

#### POST /api/v1/auth/signup

회원가입 (이메일 기반)

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123!",
  "nickname": "골프왕",
  "profile_image_url": "https://..."
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "email": "user@example.com",
    "nickname": "골프왕",
    "access_token": "eyJhbGc...",
    "refresh_token": "eyJhbGc..."
  }
}
```

#### POST /api/v1/auth/login

로그인 (이메일 기반)

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123!"
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "email": "user@example.com",
    "nickname": "골프왕",
    "profile_image_url": "https://...",
    "access_token": "eyJhbGc...",
    "refresh_token": "eyJhbGc..."
  }
}
```

#### POST /api/v1/auth/oauth/

소셜 로그인 (카카오/네이버/구글)

**Path Parameter:** provider (kakao/naver/google)

**Request Body:**

```json
{
  "access_token": "provider_access_token",
  "nickname": "골프왕" // 최초 가입 시 필수
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "email": "user@example.com",
    "nickname": "골프왕",
    "provider": "kakao",
    "is_new_user": false,
    "access_token": "eyJhbGc...",
    "refresh_token": "eyJhbGc..."
  }
}
```

#### POST /api/v1/auth/refresh

토큰 갱신

**Request Header:** Authorization: Bearer {refresh_token}

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGc...",
    "refresh_token": "eyJhbGc..."
  }
}
```

#### GET /api/v1/auth/me

내 정보 조회

**Request Header:** Authorization: Bearer {access_token}

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "email": "user@example.com",
    "nickname": "골프왕",
    "profile_image_url": "https://...",
    "provider": "kakao",
    "created_at": "2025-01-01T10:00:00Z"
  }
}
```

#### PUT /api/v1/auth/me

내 정보 수정 (닉네임, 프로필 이미지)

**Request Header:** Authorization: Bearer {access_token}

**Request Body:**

```json
{
  "nickname": "새닉네임",
  "profile_image_url": "https://..."
}
```

### 7.2 골프장 API (Golf Courses)

*기능 요구사항 3.1.2 골프장 정보 서비스 지원*

#### GET /api/v1/golf-courses

골프장 목록 조회 (지역별/가나다순)

**Query Parameters:**

- region_code (optional): 지역 코드 필터
- sort (optional): 정렬 (name_asc/name_desc/rating_desc/review_count_desc), 기본값: name_asc
- page (optional): 페이지 번호, 기본값: 1
- size (optional): 페이지 크기, 기본값: 20

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "golf_courses": [
      {
        "id": 1,
        "name": "○○ 골프클럽",
        "address": "경기도 ○○시 ○○구...",
        "region_name": "경기",
        "phone": "031-123-4567",
        "course_type": "퍼블릭",
        "hole_count": 18,
        "avg_rating": 4.5,
        "review_count": 128,
        "distance": null,
        "restaurant_count": 15
      }
    ],
    "pagination": {
      "current_page": 1,
      "total_pages": 25,
      "total_items": 500,
      "page_size": 20
    }
  }
}
```

#### GET /api/v1/golf-courses/

골프장 상세 조회

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "○○ 골프클럽",
    "address": "경기도 ○○시 ○○구...",
    "address_detail": "○○동 123-45",
    "region_name": "경기",
    "latitude": 37.1234567,
    "longitude": 127.1234567,
    "phone": "031-123-4567",
    "website": "https://www.example.com",
    "course_type": "퍼블릭",
    "hole_count": 18,
    "description": "아름다운 자연 속의 골프장...",
    "facilities": {
      "driving_range": true,
      "pro_shop": true,
      "restaurant": true,
      "locker_room": true
    },
    "avg_rating": 4.5,
    "review_count": 128,
    "view_count": 1520,
    "nearby_restaurant_count": 15
  }
}
```

#### GET /api/v1/golf-courses/nearby

현재 위치 주변 골프장 (기능 요구사항 3.1.5 위치 기반 추천)

**Query Parameters:**

- latitude (required): 현재 위도
- longitude (required): 현재 경도
- radius (optional): 검색 반경 (km), 기본값: 30
- limit (optional): 최대 결과 수, 기본값: 10

#### GET /api/v1/golf-courses//restaurants

특정 골프장 주변 맛집 조회 (기능 요구사항 3.1.3 맛집 목록)

**Query Parameters:**

- radius (optional): 반경 (5/10/15 km), 기본값: 10
- category (optional): 음식 카테고리 필터
- price_range (optional): 가격대 필터
- sort (optional): 정렬 (distance_asc/rating_desc/review_count_desc)

### 7.3 맛집 API (Restaurants)

*기능 요구사항 3.1.3 맛집 정보 서비스 지원*

#### GET /api/v1/restaurants/

맛집 상세 조회 (기능 요구사항 3.1.3 맛집 상세정보)

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 101,
    "name": "맛있는집",
    "address": "경기도 ○○시...",
    "latitude": 37.1234567,
    "longitude": 127.1234567,
    "phone": "031-234-5678",
    "category": "한식",
    "sub_category": "한우",
    "price_range": "중가",
    "price_avg": 35000,
    "business_hours": {
      "monday": "11:00-22:00",
      "tuesday": "11:00-22:00"
    },
    "holiday": "매주 일요일",
    "parking_info": "주차 가능 (20대)",
    "menu_info": [
      {"name": "한우 등심", "price": 45000},
      {"name": "갈비탕", "price": 12000}
    ],
    "description": "신선한 한우를 제공하는...",
    "images": [
      {"id": 1, "url": "https://...", "type": "thumbnail"},
      {"id": 2, "url": "https://...", "type": "food"}
    ],
    "avg_rating": 4.8,
    "review_count": 42,
    "like_count": 156,
    "view_count": 823,
    "distance_from_golf_course": 3.5,
    "is_favorited": false
  }
}
```

#### GET /api/v1/restaurants/search

맛집 검색 (기능 요구사항 3.1.3 맛집 검색)

**Query Parameters:**

- keyword (required): 검색 키워드
- category (optional): 음식 카테고리 필터
- price_range (optional): 가격대 필터
- latitude, longitude (optional): 현재 위치 기준 거리 정렬

#### GET /api/v1/restaurants/popular

인기 맛집 조회 (기능 요구사항 3.1.5 인기 맛집)

**Query Parameters:**

- criteria (optional): 인기 기준 (review_count/rating/like_count), 기본값: review_count
- region_code (optional): 지역 필터
- limit (optional): 최대 결과 수, 기본값: 10

### 7.4 리뷰 API (Reviews)

*기능 요구사항 3.1.4 리뷰 및 평점 시스템 지원*

#### POST /api/v1/reviews

리뷰 작성 (맛집 리뷰 작성: 별점, 텍스트, 사진 최대 5장)

**Request Header:** Authorization: Bearer {access_token}

**Request Body (multipart/form-data):**

```json
{
  "target_type": "restaurant",
  "target_id": 101,
  "rating": 5,
  "content": "정말 맛있었습니다!",
  "visit_date": "2025-11-20",
  "images": [File, File, ...] // 최대 5개
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "review_id": 501,
    "target_type": "restaurant",
    "target_id": 101,
    "rating": 5,
    "content": "정말 맛있었습니다!",
    "images": ["https://...", "https://..."],
    "created_at": "2025-11-28T15:30:00Z"
  }
}
```

#### PUT /api/v1/reviews/

리뷰 수정 (기능 요구사항 3.1.4 내 리뷰 관리)

**Request Body:**

```json
{
  "rating": 4,
  "content": "수정된 리뷰 내용",
  "images_to_keep": [1, 2], // 유지할 이미지 ID
  "new_images": [File, File] // 새로 추가할 이미지
}
```

#### DELETE /api/v1/reviews/

리뷰 삭제 (기능 요구사항 3.1.4 내 리뷰 관리)

#### POST /api/v1/reviews//like

리뷰 공감 (기능 요구사항 3.1.4 리뷰 공감)

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "review_id": 501,
    "like_count": 16,
    "is_liked": true
  }
}
```

### 7.5 즐겨찾기 API (Favorites)

#### GET /api/v1/favorites

즐겨찾기 목록

**Request Header:** Authorization: Bearer {access_token}

**Query Parameters:**

- target_type (optional): golf_course/restaurant
- page, size

#### POST /api/v1/favorites

즐겨찾기 추가

**Request Header:** Authorization: Bearer {access_token}

**Request Body:**

```json
{
  "target_type": "restaurant",
  "target_id": 101
}
```

#### DELETE /api/v1/favorites/

즐겨찾기 삭제

### 7.6 검색 기록 API

#### GET /api/v1/search/history

검색 기록 조회

#### DELETE /api/v1/search/history

검색 기록 삭제

### 7.7 공통 응답 형식

#### 성공 응답

```json
{
  "success": true,
  "data": {...}
}
```

#### 오류 응답

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지",
    "details": {...}
  }
}
```

#### 페이지네이션 형식

```json
{
  "pagination": {
    "current_page": 1,
    "total_pages": 10,
    "total_items": 200,
    "page_size": 20,
    "has_next": true,
    "has_prev": false
  }
}
```

## 8. 화면 설계 ⭐⭐⭐

> **이 섹션은 3.1 기능 요구사항의 모든 기능을 지원하도록 매우 상세하게 설계되었습니다.**

### 8.1 화면 구조도 (Screen Hierarchy)

```
App Root
├── 1. 스플래시 화면 (SplashActivity)
├── 2. 온보딩 화면 (OnboardingActivity) - 최초 실행 시
├── 3. 로그인/회원가입 (AuthActivity)
│   ├── 3.1 로그인 화면 (LoginFragment)
│   ├── 3.2 회원가입 화면 (SignupFragment)
│   └── 3.3 비밀번호 찾기 (PasswordResetFragment)
└── 4. 메인 화면 (MainActivity - Bottom Navigation)
    ├── 4.1 홈 탭 (HomeFragment)
    ├── 4.2 골프장 탭 (GolfCourseListFragment)
    ├── 4.3 맛집 탭 (RestaurantListFragment)
    ├── 4.4 마이페이지 탭 (MyPageFragment)
    ├── 5. 골프장 상세 (GolfCourseDetailActivity)
    │   ├── 5.1 골프장 정보 탭
    │   ├── 5.2 주변 맛집 탭
    │   └── 5.3 리뷰 탭
    ├── 6. 맛집 상세 (RestaurantDetailActivity)
    │   ├── 6.1 맛집 정보 탭
    │   ├── 6.2 메뉴 탭
    │   └── 6.3 리뷰 탭
    ├── 7. 리뷰 작성 (ReviewWriteActivity)
    ├── 8. 검색 (SearchActivity)
    │   ├── 8.1 골프장 검색
    │   └── 8.2 맛집 검색
    ├── 9. 지도 (MapActivity)
    ├── 10. 즐겨찾기 목록 (FavoriteListActivity)
    ├── 11. 내 리뷰 목록 (MyReviewListActivity)
    └── 12. 설정 (SettingsActivity)
```

### 8.2 주요 화면 상세 설계

#### 1. 스플래시 화면 (SplashActivity)

**목적**: 앱 로딩 및 초기화
**기능**:

- 앱 로고 표시
- 자동 로그인 체크 (저장된 토큰 확인)
- 온보딩 표시 여부 확인

**화면 구성**:

- [중앙] 앱 로고 및 앱 이름
- [하단] 로딩 인디케이터

#### 2. 온보딩 화면 (OnboardingActivity)

**목적**: 앱 주요 기능 소개 (최초 실행 시에만)
**기능**:

- ViewPager2로 3-4개 온보딩 슬라이드
- 건너뛰기 버튼
- 시작하기 버튼

#### 3. 로그인/회원가입 화면 (AuthActivity)

*기능 요구사항 3.1.1 회원 관리 시스템 구현*

**3.1 로그인 화면 (LoginFragment)**
**기능**:

- 이메일 로그인
- 소셜 로그인 (카카오/네이버/구글)

**화면 구성**:

- [상단] 앱 로고
- [중앙] 이메일 입력 필드
- [중앙] 비밀번호 입력 필드
- [중앙] "로그인" 버튼
- [하단] 소셜 로그인 버튼 3개

#### 4. 메인 화면 (MainActivity)

**4.1 홈 탭 (HomeFragment)**
*기능 요구사항 3.1.5 홈 및 탐색 기능 구현*

**기능**:

- 위치 기반 주변 골프장 표시
- 인기 맛집 노출
- 최근 리뷰 미리보기

**화면 구성**:

- [상단] 검색바
- [상단] 현재 위치 표시 + 위치 변경 버튼
- [스크롤 영역]
  - "주변 골프장" 섹션 (수평 스크롤 카드 리스트)
  - "인기 맛집" 섹션 (수직 리스트)
  - "최근 리뷰" 섹션 (수직 리스트)

**4.2 골프장 탭 (GolfCourseListFragment)**
*기능 요구사항 3.1.2 골프장 정보 서비스 - 골프장 목록/검색 구현*

**기능**:

- 골프장 목록 표시 (지역별/가나다순)
- 골프장 검색
- 정렬 및 필터링

**화면 구성**:

- [상단] 검색바
- [상단] 지역 필터 칩
- [상단] 정렬 드롭다운
- [스크롤 영역] 골프장 카드 리스트

#### 5. 골프장 상세 화면 (GolfCourseDetailActivity)

*기능 요구사항 3.1.2 골프장 정보 서비스 - 골프장 상세정보 구현*

**기능**:

- 골프장 상세 정보 표시
- 주변 맛집 표시
- 리뷰 조회

**화면 구성**:

- [상단] 뒤로가기 + 공유 + 즐겨찾기 버튼
- [스크롤 영역]
  - 골프장 대표 이미지
  - 골프장 이름 및 평점
  - TabLayout (정보/주변 맛집/리뷰)

#### 6. 맛집 상세 화면 (RestaurantDetailActivity)

*기능 요구사항 3.1.3 맛집 정보 서비스 - 맛집 상세정보 구현*

**기능**:

- 맛집 상세 정보 표시 (메뉴, 가격, 영업시간, 주차 정보, 사진)
- 리뷰 조회
- 지도 보기 (골프장과 맛집 간 거리 및 경로)

**화면 구성**:

- [상단] 뒤로가기 + 공유 + 즐겨찾기 버튼
- [스크롤 영역]
  - 이미지 갤러리
  - 맛집 이름 및 정보
  - TabLayout (정보/메뉴/리뷰)
- [하단 고정] 전화하기/길찾기/리뷰 작성 버튼

#### 7. 리뷰 작성 화면 (ReviewWriteActivity)

*기능 요구사항 3.1.4 리뷰 및 평점 시스템 - 맛집 리뷰 작성 구현*

**기능**:

- 별점 선택 (5점 만점)
- 텍스트 리뷰 작성
- 사진 첨부 (최대 5장)

**화면 구성**:

- [상단] 뒤로가기 + "리뷰 작성" 타이틀 + "완료" 버튼
- [스크롤 영역]
  - 대상 정보
  - 방문 날짜 선택
  - 별점 선택
  - 텍스트 입력 영역
  - 사진 첨부 영역 (최대 5개)

#### 8. 검색 화면 (SearchActivity)

*기능 요구사항 3.1.2 골프장 검색, 3.1.3 맛집 검색 구현*

**기능**:

- 골프장/맛집 통합 검색
- 최근 검색어 표시
- 실시간 검색 결과

#### 9. 지도 화면 (MapActivity)

*기능 요구사항 3.1.3 맛집 지도 보기 - 골프장과 맛집 간 거리 및 경로 표시*

**기능**:

- 골프장과 주변 맛집을 지도에 표시
- 경로 표시
- 거리 계산

**화면 구성**:

- [전체] Kakao Map
- [하단] 선택한 맛집 정보 카드 (바텀시트)

### 8.3 화면 흐름도 (User Flow)

**신규 사용자 플로우**:
스플래시 → 온보딩 → 로그인/회원가입 → 메인(홈)

**골프장 검색 플로우**:
메인(골프장 탭) → 검색 → 골프장 목록 → 골프장 상세 → 주변 맛집 → 맛집 상세 → 리뷰 작성

**맛집 찾기 플로우**:
메인(홈) → 주변 골프장 선택 → 골프장 상세 → 주변 맛집 탭 → 맛집 상세 → 지도 보기 → 길찾기

**리뷰 작성 플로우**:
맛집 상세 → 리뷰 작성 → 사진 첨부 → 완료 → 맛집 상세(리뷰 반영)

### 8.4 UI/UX 가이드라인

**컬러 스킴**:

- Primary Color: 골프 그린을 연상시키는 색상 (#2E7D32)
- Secondary Color: 따뜻한 오렌지 (#FF6F00)
- Background: 밝은 회색 (#F5F5F5)
- Text: 어두운 회색 (#212121)

**타이포그래피**:

- 제목: 18-24sp, Bold
- 본문: 14-16sp, Regular
- 작은 텍스트: 12sp, Regular

**간격 및 여백**:

- 카드 간격: 8-12dp
- 섹션 여백: 16-24dp
- 내부 패딩: 12-16dp

## 9. 프로젝트 일정

### 9.1 전체 일정 (총 16주)

| 단계            | 기간      | 주요 작업                                   |
| --------------- | --------- | ------------------------------------------- |
| 기획 및 설계    | 1-2주차   | 요구사항 확정, 화면 설계, DB 설계, API 설계 |
| 디자인          | 2-4주차   | UI/UX 디자인, 디자인 시스템 구축            |
| 개발 환경 구축  | 3주차     | 서버 인프라 구축, 개발 환경 설정            |
| 백엔드 개발     | 4-9주차   | API 개발, DB 구축, 데이터 수집              |
| 프론트엔드 개발 | 5-11주차  | Android 앱 개발                             |
| 통합 및 테스트  | 12-14주차 | API 연동, QA 테스트, 버그 수정              |
| 배포 준비       | 15주차    | 스토어 등록 준비, 베타 테스트               |
| 런칭            | 16주차    | Google Play 스토어 출시                     |

### 9.2 마일스톤

- M1 (4주차): 디자인 완료 및 개발 착수
- M2 (9주차): 백엔드 API 개발 완료
- M3 (11주차): 프론트엔드 개발 완료
- M4 (14주차): 통합 테스트 완료
- M5 (16주차): 정식 출시

## 10. 데이터 수집 및 운영 계획

### 10.1 초기 데이터 수집

골프장 데이터는 대한골프장경영협회, 공공데이터포털 등 공개된 자료를 기반으로 수집하고, 맛집 데이터는 카카오맵, 네이버 지도 API를 활용하여 골프장 주변 음식점 정보를 수집합니다. 초기 운영 시에는 관리자가 직접 큐레이션한 추천 맛집 100곳을 우선 등록하여 서비스 품질을 확보합니다.

### 10.2 데이터 검증 및 관리

사용자 제보 맛집은 관리자 승인 후 등록되도록 하며, 정기적으로 폐업 여부 및 정보 변경 사항을 확인합니다. 리뷰의 경우 욕설, 광고성 글 등을 필터링하는 금칙어 시스템을 도입하고, 신고 누적 리뷰는 관리자 검토 후 처리합니다.

## 11. 수익화 계획 (2차 단계)

### 11.1 무료 서비스 단계 목표

- MAU (월간 활성 사용자) 10,000명 달성
- 리뷰 콘텐츠 5,000건 이상 확보
- 골프장-맛집 매핑 데이터 고도화

### 11.2 수익 모델 (유료 전환 시)

**광고 수익**: 앱 내 배너 광고, 맛집 상세 페이지 네이티브 광고, 골프장/맛집 프리미엄 노출 광고

**프리미엄 구독 모델**:

| 기능      | 무료 | 프리미엄 (월 4,900원) |
| --------- | ---- | --------------------- |
| 맛집 검색 | O    | O                     |
| 리뷰 작성 | O    | O                     |
| 광고 제거 | X    | O                     |
| 맛집 쿠폰 | X    | O                     |
| 코스 추천 | X    | O                     |
| 예약 대행 | X    | O                     |

**제휴 수수료**: 맛집 예약 연동 시 건당 수수료, 골프장 예약 연동 시 건당 수수료

## 12. 리스크 관리

| 리스크             | 발생 가능성 | 영향도 | 대응 방안                              |
| ------------------ | ----------- | ------ | -------------------------------------- |
| 초기 데이터 부족   | 높음        | 높음   | 관리자 직접 큐레이션, 리뷰 작성 이벤트 |
| 사용자 확보 어려움 | 중간        | 높음   | 골프 커뮤니티 마케팅, 인플루언서 협업  |
| 서버 장애          | 낮음        | 높음   | 이중화 구성, 모니터링 알림 설정        |
| 저작권 이슈        | 낮음        | 중간   | 이미지 출처 관리, 사용자 업로드 가이드 |
| 경쟁 서비스 출현   | 중간        | 중간   | 골프 특화 콘텐츠 강화, 커뮤니티 활성화 |

## 13. 산출물 목록

| 구분   | 산출물                     | 형식              |
| ------ | -------------------------- | ----------------- |
| 기획   | 요구사항 정의서            | Word/PDF          |
| 기획   | 화면 설계서 (와이어프레임) | Figma             |
| 기획   | 기능 명세서                | Excel             |
| 설계   | DB 설계서 (ERD 포함)       | Word/PDF          |
| 설계   | API 명세서                 | Swagger/PDF       |
| 디자인 | UI 디자인                  | Figma             |
| 디자인 | 디자인 가이드              | Figma/PDF         |
| 개발   | 소스 코드 (Android)        | GitHub Repository |
| 개발   | 소스 코드 (Backend)        | GitHub Repository |
| 테스트 | 테스트 케이스              | Excel             |
| 테스트 | 테스트 결과서              | Word/PDF          |
| 배포   | 스토어 등록 자료           | 이미지/텍스트     |
| 운영   | 운영 매뉴얼                | Word/PDF          |

## 14. 승인 및 서명

본 작업명세서(SOW)의 내용을 검토하고 승인합니다.

| 역할            | 이름 | 서명 | 날짜 |
| --------------- | ---- | ---- | ---- |
| 프로젝트 발주자 |      |      |      |
| 프로젝트 관리자 |      |      |      |
| 개발 책임자     |      |      |      |

---

**문서 버전**: 2.0
**작성일**: 2025년 11월 28일
**최종 수정일**: 2025년 11월 28일