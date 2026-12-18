# Crema 디자인 시스템 매핑

Figma 파일 [Foundation / Components](https://www.figma.com/design/VYXpeic3ppebSii84OpUDr/Crema?node-id=0-1), [PC UI](https://www.figma.com/design/VYXpeic3ppebSii84OpUDr/Crema?node-id=1-18766), [Mobile UI](https://www.figma.com/design/VYXpeic3ppebSii84OpUDr/Crema?node-id=1-18767).

아래는 Figma에서 관찰한 이름과 기존 코드의 의미 기반 매핑이다. 노드의 이름·variant·크기를 확인하고 코드의 공개 props를 읽은 뒤 사용한다. 부분 매핑은 실제 화면과 대조해서 조합한다.

| Figma 이름 또는 용도 | 코드 import (`@/components/…`) | Figma 기준 노드 / 적용 규칙 |
|---|---|---|
| `button/squareButton` | `atoms` · Button | `1:23018`; primary → primary, secondary → secondary, tertiary → white, disabled → disabled; 실제 높이로 size 선택 |
| `button/circleButton` | `atoms` · Button | `1:23065`; shape=pill |
| `button/long`, `button/textButton` | `atoms` · Button | `1:23106`, `1:23120`; fullWidth, ghost 등 의도에 맞게 선택 |
| `button/pageButton`, `pagination` | `molecules` · Pagination | `1:23127`, `1:23552` |
| `badge/numberTag`, `badge/roleTag`, `badge/circleTag`, `badge/squareTag` | `atoms` · Badge | `1:23154`, `1:23156`, `1:23161`, `1:23172`; 목적·형태·색상 variant 확인 |
| 진행 표시 | `atoms` · ProgressBar | 의미 기준 |
| `toggleSwitch` | `atoms` · Toggle 또는 `molecules` · LabeledToggle | 라벨 유무 기준 |
| `checkbox` | `atoms` · Checkbox | `1:23274`; 접근 가능한 이름 지정 |
| 라디오 / 단일 선택 | `atoms` · Radio, `molecules` · RadioGroup | 의미 기준 |
| `dropdownItem` 등 항목 | `atoms` · Item | 부분 매핑 |
| `tooltip` | `atoms` · Tooltip | `1:23366` |
| `Divider/Divider`, `divider/profileDivider` | `atoms` · Divider | 방향 및 목적 확인 |
| `CloseX`, `DeleteX`, `leftArrow`, `rightArrow`, `Bell` 등 클릭 아이콘 | `atoms` · IconButton + lucide-react | 접근 가능한 이름 필수 |
| `Input/textField`, `textInput` | `molecules` · TextField | `1:24089`; 입력값과 상태 보존 |
| `Input/textArea` | `molecules` · TextArea | `1:24130` |
| `Input/searchField` | `molecules` · SearchInput | `1:24138`; 검색어 라벨 제공 |
| `dropdown` | `molecules` · Select | `1:23568`; 옵션과 선택값 보존 |
| `selctionDay`, `filterTabs`, `list/tagList` | `molecules` · Chip 또는 `atoms` · Badge | 선택 가능 여부 기준 |
| `selectionCard` | `molecules` · OptionCard | `1:23513` |
| `tab` | `molecules` · Tabs | `1:23500` |
| `group/filterGroup` | `molecules` · CheckboxGroup / RadioGroup | `1:23995`; 선택 제약 보존 |
| `starLg`, `rating`, 평점 | `molecules` · StarRating | 선택·읽기 상태 유지 |
| 단계별 진행 | `molecules` · Stepper | 의미 기준 |
| `Input/fileUpload`, `fileUpload` | `molecules` · FileUploadEmpty / FileItem | `1:23632`; 파일 상태 처리 |
| `card/dashboard`, `card/overallRating` | `molecules` · StatCard | `1:23669`, `1:23823`; 부분 매핑 |
| 정보 안내 배너 | `molecules` · InfoBanner | 의미 기준 |
| 인용·후기 콘텐츠 | `molecules` · QuoteCard | 의미 기준 |
| `list/chatList`, `list/chatListOpened` | `molecules` · ListRow | `1:23904`; 부분 매핑 |
| `header` | `organisms` · Gnb | `1:24438`; 모바일 compact 사용 |
| `banner` | `organisms` · CoffeeChatBanner | 커피챗 상세 배너에 해당할 때만 |
| `footer` | `organisms` · Footer | 공통 푸터 |
| `emptyState` | `organisms` · EmptyState | 비어 있는 콘텐츠 상태 |
| 오류 및 없는 페이지 | `organisms` · NotFound | 의미 기준 |
| `card/sunbaeCard`, `card/profile`, `card/profile/card/overview` | `organisms` · ProfileCard | `1:23697`, `1:23782`, `1:23852`; 부분 매핑 |
| `reviewList`, `card/review` | `organisms` · ReviewList / ReviewItem | `1:24535`, `1:23863`; 부분 매핑 |
| `sideMenu`, `profileSideBar` | `organisms` · SideMenu 계열 | `1:24320`; 페이지 메뉴 구조에 맞게 조합 |
| `popupContainer` | `organisms` · Modal | PC `1:26215`, Mobile `1:63924`; 공통 모달, 기존 버튼 재사용 |

## 토큰 매핑

- Figma Color/Label, Fill → `text-label-*`, `bg-fill-*`; Border → `border-line-*`; Radius → `rounded-*`; Spacing → `p-*`, `gap-*`; Typography → `text-*`.
- `tokens/` CSV와 `tailwind.config.ts`를 실제 코드 토큰의 기준으로 사용한다. Figma에서 관찰한 `#E45D2A`와 현재 코드 Primary `#E55A2B`, Figma Button/md 40px와 코드 Button/md 40px 등 값을 대조한다. 명칭만으로 사이즈를 결정하지 않는다.
- 모바일 360–767px / tablet 768–1023px / nav 1024–1279px / desktop 1280px 이상. 모바일 여백 16px, tablet 24px, nav 32px, desktop 40px.
- 레이아웃과 콘텐츠 크기에 필요한 특수 치수는 해당 Figma 기준을 기록한다. 전역 토큰 차이는 독립적인 변경으로 검토한다.

## 화면 레퍼런스

| 목적 | PC | Mobile | 활용 |
|---|---|---|---|
| 홈 / 랜딩 | `1:25417` | `1:60412` | Gnb, 검색창, 태그 및 섹션 레이아웃. 검색 섹션 `1:25423` / `1:60418`은 `Patterns/HomeSearch`로 변환 |
| 선배 찾기 | `1:26226` | `1:60625` | `/mentors`, `Pages/MentorSearch`; Gnb, SearchInput, SideMenu, ProfileCard listing, Select, Pagination, Footer. 모바일 필터 `1:61712`, `1:61753` |
| 모달 | `1:26215` | `1:63924` | 인증 완료 및 커피챗 미등록 모달, `Organisms/Modal` 스토리 |
| 대시보드 | `1:25686` | `1:59369` | 프로필, 통계, 커피챗 목록, 모바일 레이아웃 |

예약 캘린더, 화상 통화, 복합 카드, 상세 폼 등은 기존 컴포넌트로 정확하게 표현 가능한 영역과 신규 패턴을 화면별로 확인해야 한다. 실제 데이터 연결이나 프로토타입의 전환이 필요하면 요구사항을 확인한다.
