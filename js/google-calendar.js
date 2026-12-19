// 강전도사의 하루 - 구글 캘린더 일정 (2026-12-01 ~ 2027-03-31 · 개인 및 교회 공용 달력)
// 출처: haram-planner-src/google-calendar-events.json (Google Calendar API events.list 형식 그대로)
'use strict';

const GOOGLE_CALENDAR_SOURCE = '구글 캘린더';
const GOOGLE_CALENDAR_RANGE = { first: '2026-12-01', last: '2027-03-31' };

const GOOGLE_CALENDAR_RAW = [
 {
  "end": {
   "date": "2026-12-06"
  },
  "id": "20261205_go05o2gv56sskd9ttf7eah4d18",
  "start": {
   "date": "2026-12-05"
  },
  "summary": "Hanukkah (Day 1)"
 },
 {
  "end": {
   "date": "2026-12-07"
  },
  "id": "20261206_28kosmn88qnla4kcpbvd6kflio",
  "start": {
   "date": "2026-12-06"
  },
  "summary": "Hanukkah (Day 2)"
 },
 {
  "end": {
   "date": "2026-12-08"
  },
  "id": "20261207_qs5s2jihsq0fb5veejebni4f5g",
  "start": {
   "date": "2026-12-07"
  },
  "summary": "Hanukkah (Day 3)"
 },
 {
  "end": {
   "date": "2026-12-09"
  },
  "id": "20261208_dpcr4suum7irak1s6i82577ojk",
  "start": {
   "date": "2026-12-08"
  },
  "summary": "Hanukkah (Day 4)"
 },
 {
  "end": {
   "date": "2026-12-10"
  },
  "id": "20261209_3uq6v4d5u3jojcbdgdetd1e84o",
  "start": {
   "date": "2026-12-09"
  },
  "summary": "Hanukkah (Day 5)"
 },
 {
  "end": {
   "date": "2026-12-11"
  },
  "id": "20261210_cop7upjt91fohjfdukti37s8kg",
  "start": {
   "date": "2026-12-10"
  },
  "summary": "Hanukkah (Day 6) / Rosh Chodesh Tevet"
 },
 {
  "end": {
   "date": "2026-12-12"
  },
  "id": "20261211_e1tlgf8q5vgbeh8ureck0es4oo",
  "start": {
   "date": "2026-12-11"
  },
  "summary": "Hanukkah (Day 7)"
 },
 {
  "end": {
   "date": "2026-12-13"
  },
  "id": "20261212_h6998qc6qph7ikptustqj850a0",
  "start": {
   "date": "2026-12-12"
  },
  "summary": "Hanukkah (Day 8)"
 },
 {
  "end": {
   "date": "2026-12-21"
  },
  "id": "20261220_9n7hjflrtgso06fcpm7ftanvao",
  "start": {
   "date": "2026-12-20"
  },
  "summary": "Asarah B'Tevet (Tenth of Tevet)"
 },
 {
  "end": {
   "date": "2027-01-24"
  },
  "id": "20270123_qjh3dieh3aufa9aq2au1famnu4",
  "start": {
   "date": "2027-01-23"
  },
  "summary": "Tu Bishvat"
 },
 {
  "end": {
   "date": "2027-03-23"
  },
  "id": "20270322_375qmqa4b11ggc21cptsahf7vs",
  "start": {
   "date": "2027-03-22"
  },
  "summary": "Fast of Esther"
 },
 {
  "end": {
   "date": "2027-03-23"
  },
  "id": "20270322_crpnv6ks28o2gnfrbubqu05mr0",
  "start": {
   "date": "2027-03-22"
  },
  "summary": "Purim Eve"
 },
 {
  "end": {
   "date": "2027-03-24"
  },
  "id": "20270323_k69tc1lt2m935pno9pvq3bvpmo",
  "start": {
   "date": "2027-03-23"
  },
  "summary": "Purim"
 },
 {
  "end": {
   "date": "2027-03-25"
  },
  "id": "20270324_mnv0l6011e0g7g9hr2onjulfdk",
  "start": {
   "date": "2027-03-24"
  },
  "summary": "Shushan Purim"
 },
 {
  "description": "기념일\n기념일을 숨기려면 Google Calendar 설정 > 대한민국의 휴일 캘린더로 이동하세요.",
  "end": {
   "date": "2026-12-04"
  },
  "id": "20261203_fc16jo8rmhi749rnejobmtnphs",
  "start": {
   "date": "2026-12-03"
  },
  "summary": "국민주권의 날"
 },
 {
  "description": "기념일\n기념일을 숨기려면 Google Calendar 설정 > 대한민국의 휴일 캘린더로 이동하세요.",
  "end": {
   "date": "2026-12-25"
  },
  "id": "20261224_ffjorlipd0ccinupc1n986oapc",
  "start": {
   "date": "2026-12-24"
  },
  "summary": "크리스마스 이브"
 },
 {
  "description": "공휴일",
  "end": {
   "date": "2026-12-26"
  },
  "id": "20261225_btnvb580466nmohle97oth3hq0",
  "start": {
   "date": "2026-12-25"
  },
  "summary": "크리스마스"
 },
 {
  "description": "기념일\n기념일을 숨기려면 Google Calendar 설정 > 대한민국의 휴일 캘린더로 이동하세요.",
  "end": {
   "date": "2027-01-01"
  },
  "id": "20261231_1csv83v0c999du06aha7lnb8gs",
  "start": {
   "date": "2026-12-31"
  },
  "summary": "섣달 그믐날"
 },
 {
  "description": "공휴일",
  "end": {
   "date": "2027-01-02"
  },
  "id": "20270101_gf4q7f9dl8hfnk1pdb7lgh8u20",
  "start": {
   "date": "2027-01-01"
  },
  "summary": "새해첫날"
 },
 {
  "description": "공휴일",
  "end": {
   "date": "2027-02-08"
  },
  "id": "20270207_5gmovio233ajccn53d5645asco",
  "start": {
   "date": "2027-02-07"
  },
  "summary": "설날"
 },
 {
  "description": "공휴일",
  "end": {
   "date": "2027-02-09"
  },
  "id": "20270208_2uq6a83of1pgma84sqc23cnihg",
  "start": {
   "date": "2027-02-08"
  },
  "summary": "설날 연휴"
 },
 {
  "description": "공휴일",
  "end": {
   "date": "2027-02-10"
  },
  "id": "20270209_j08pk6aumlaj0g3vrae8ap8pcc",
  "start": {
   "date": "2027-02-09"
  },
  "summary": "쉬는 날 설날"
 },
 {
  "description": "공휴일",
  "end": {
   "date": "2027-03-02"
  },
  "id": "20270301_btkj41ud0vr2pb9ipne21fmu80",
  "start": {
   "date": "2027-03-01"
  },
  "summary": "삼일절"
 },
 {
  "end": {
   "dateTime": "2026-12-07T16:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "c9h3achg6lij0b9icoo3cb9k71gmcb9o64rj2b9o6pi32ohmcphmccph60",
  "start": {
   "dateTime": "2026-12-07T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "문콜레 2"
 },
 {
  "end": {
   "date": "2026-12-14"
  },
  "id": "6th3coj164r36b9jc4p32b9k6oojebb1chimcb9g6sp30cr46so30ohh60_20261213",
  "start": {
   "date": "2026-12-13"
  },
  "summary": "동욱이생일"
 },
 {
  "description": "음력 12월07 일 기념일 반복입니다.",
  "end": {
   "date": "2027-01-15"
  },
  "id": "ngj4had1hr079rvhs7kc0md5gk",
  "start": {
   "date": "2027-01-14"
  },
  "summary": "곽권사님 생신"
 },
 {
  "description": "음력 12월20 일 기념일 반복입니다.",
  "end": {
   "date": "2027-01-28"
  },
  "id": "m3d41ci3g8i3mfabnfu1b3stks",
  "start": {
   "date": "2027-01-27"
  },
  "summary": "성수씨 생일"
 },
 {
  "end": {
   "date": "2027-02-09"
  },
  "id": "brk3b3057i73vanru6tij6i904_20270208",
  "start": {
   "date": "2027-02-08"
  },
  "summary": "강현주전도사 돌파의 통로님의 생일"
 },
 {
  "end": {
   "date": "2027-02-09"
  },
  "id": "vjgngj1kli3aasvqbsl4qeen6s_20270208",
  "start": {
   "date": "2027-02-08"
  },
  "summary": "생일 축하합니다!"
 },
 {
  "end": {
   "date": "2027-02-12"
  },
  "id": "6os3ed1iccs3ebb36cp64b9k6kr3ib9ocph3cb9mccojgdr36hj3ee1ic8_20270211",
  "start": {
   "date": "2027-02-11"
  },
  "summary": "재원이생일"
 },
 {
  "description": "음력 01월29 일 기념일 반복입니다.",
  "end": {
   "date": "2027-03-08"
  },
  "id": "uh7b5r8cnkfrf3u0g8hti2edf8",
  "start": {
   "date": "2027-03-07"
  },
  "summary": "강장로님 생신"
 },
 {
  "end": {
   "date": "2027-03-23"
  },
  "id": "6him6c1i6grj2b9h6oo34b9k61hmcb9o6sq62b9n6hj6cdb26lh6apj16g_20270322",
  "start": {
   "date": "2027-03-22"
  },
  "summary": "지연이 생일"
 },
 {
  "end": {
   "dateTime": "2026-12-01T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20261201T003000Z",
  "start": {
   "dateTime": "2026-12-01T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2026-12-03"
  },
  "id": "7pipo5c1epod5bhmvf1vhe64rr",
  "start": {
   "date": "2026-12-02"
  },
  "summary": "오후2시/ 내년예산협의 김대철장로 김진두장로 "
 },
 {
  "end": {
   "dateTime": "2026-12-02T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cmap65aqddg3bohjofv6c6fvr1_20261202T010000Z",
  "start": {
   "dateTime": "2026-12-02T10:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-02T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20261202T020000Z",
  "start": {
   "dateTime": "2026-12-02T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2026-12-02T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6opj4d1p71i32b9p6phm6b9kchhj0bb2cco3cbb46li3ec1gc9i34dpnc4",
  "start": {
   "dateTime": "2026-12-02T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "권사회 총회"
 },
 {
  "end": {
   "dateTime": "2026-12-02T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bmpu25c820bs3liuuhfrnpnhh_20261202T030000Z",
  "start": {
   "dateTime": "2026-12-02T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "여신도회 지선교별 정기모임"
 },
 {
  "end": {
   "dateTime": "2026-12-02T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20261202T034500Z",
  "start": {
   "dateTime": "2026-12-02T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2026-12-02T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20261202T110000Z",
  "start": {
   "dateTime": "2026-12-02T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "date": "2026-12-04"
  },
  "id": "4ufk27cu90j9ukldm74lbnrrcb",
  "start": {
   "date": "2026-12-03"
  },
  "summary": "월차 / 안정규 목사"
 },
 {
  "end": {
   "dateTime": "2026-12-03T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0cj7qnv47e010pufb6o4osm2rl_20261203T020000Z",
  "start": {
   "dateTime": "2026-12-03T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-04T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20261204T050000Z",
  "start": {
   "dateTime": "2026-12-04T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2026-12-04T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0of3e91amhdcrkl7kmorv1h9la_20261204T100000Z",
  "start": {
   "dateTime": "2026-12-04T19:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-04T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20261204T113000Z",
  "start": {
   "dateTime": "2026-12-04T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "date": "2026-12-06"
  },
  "id": "60sj0dr5cgo6ab9i70ojeb9k71hmcb9pcgpj8bb268s62or3cpj32cpmcc_20261205",
  "start": {
   "date": "2026-12-05"
  },
  "summary": "온가족 새벽기도회/ 장은경집사"
 },
 {
  "end": {
   "date": "2026-12-06"
  },
  "id": "68qm4o9k6dhjab9h6opm2b9k65i6abb1cphm4bb4coq36cj1cphj8dj4co",
  "start": {
   "date": "2026-12-05"
  },
  "summary": "정책당회"
 },
 {
  "end": {
   "dateTime": "2026-12-05T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20261205T003000Z",
  "start": {
   "dateTime": "2026-12-05T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2026-12-07"
  },
  "id": "75hm4db374rjib9o6krj4b9k6cr6ab9o6ks66b9m61j3ic9ocgq3cor16k_20261206",
  "start": {
   "date": "2026-12-06"
  },
  "summary": "점심식사후/ 정기당회"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 45:18-25\n시편: 시 72:1-7, 18-19\n서신서: 롬 15:4-13\n복음서: 눅 1:26-38",
  "end": {
   "date": "2026-12-06"
  },
  "id": "jqjg7l5i4k3jk3um5elpr25fsk",
  "start": {
   "date": "2026-12-06"
  },
  "summary": "대림절 둘째주일"
 },
 {
  "end": {
   "dateTime": "2026-12-06T11:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1qmln0mijdep910ubkfsj5jqjf_20261206T013000Z",
  "start": {
   "dateTime": "2026-12-06T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "신임직분자교육"
 },
 {
  "end": {
   "dateTime": "2026-12-06T13:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6cs66p33c5ij8b9jc5ijab9k6di36b9pc9hmcb9j64pjgdb56pj6co9lc8",
  "start": {
   "dateTime": "2026-12-06T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "새가족국 식사모임 오후 12시 "
 },
 {
  "end": {
   "dateTime": "2026-12-06T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "61ij0dhn6sojebb4ccqj2b9k6hhjcb9o65h32b9gcco68c9pckp3ep3370_20261206T040000Z",
  "start": {
   "dateTime": "2026-12-06T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "유아세례교육/영유아부실"
 },
 {
  "end": {
   "dateTime": "2026-12-06T14:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "2ptj0hq01mdqs4niihckhpg65c_20261206T043000Z",
  "start": {
   "dateTime": "2026-12-06T13:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-06T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "49er9nikvqj5v9g7c79aaidiov_20261206T050000Z",
  "start": {
   "dateTime": "2026-12-06T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "신임직분자교육"
 },
 {
  "end": {
   "dateTime": "2026-12-06T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20261206T060000Z",
  "start": {
   "dateTime": "2026-12-06T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2026-12-06T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20261206T063000Z",
  "start": {
   "dateTime": "2026-12-06T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2026-12-09"
  },
  "id": "64rjeohj6gpjgb9g6gqjcb9kc5ijeb9p74r62b9gcoqmce9m6hij2d9kck",
  "start": {
   "date": "2026-12-08"
  },
  "summary": "점심/ 광명의집"
 },
 {
  "end": {
   "dateTime": "2026-12-08T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20261208T003000Z",
  "start": {
   "dateTime": "2026-12-08T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2026-12-08T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "he54ed7uevvu4d6a03skbtjmlg",
  "start": {
   "dateTime": "2026-12-08T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "이동윤 집사 사업장 심방 / 최신권"
 },
 {
  "end": {
   "dateTime": "2026-12-08T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cpgjge9j65ijib9nccs38b9kcorm6b9pc4pjib9ocgs3ie9g68p3icpocc",
  "start": {
   "dateTime": "2026-12-08T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "점심 백미경권사/ 강현주전도사"
 },
 {
  "end": {
   "dateTime": "2026-12-09T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cmap65aqddg3bohjofv6c6fvr1_20261209T010000Z",
  "start": {
   "dateTime": "2026-12-09T10:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-09T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20261209T020000Z",
  "start": {
   "dateTime": "2026-12-09T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2026-12-09T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6m81ljfikk1qths9k2c1he0ib9_20261209T030000Z",
  "start": {
   "dateTime": "2026-12-09T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요 중보 기도회"
 },
 {
  "end": {
   "dateTime": "2026-12-09T14:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6gs36dj16dgmab9k6os6ab9k6hgj8bb261h68bb375ijee1nc5gj4o9g6c",
  "start": {
   "dateTime": "2026-12-09T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "식사 / 이승영 목사"
 },
 {
  "end": {
   "dateTime": "2026-12-09T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20261209T034500Z",
  "start": {
   "dateTime": "2026-12-09T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2026-12-09T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "lrjcrbhli577v2t05igr3rmbkk",
  "start": {
   "dateTime": "2026-12-09T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "정윤 성도 만남 / 최신권"
 },
 {
  "end": {
   "dateTime": "2026-12-09T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20261209T110000Z",
  "start": {
   "dateTime": "2026-12-09T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "date": "2026-12-11"
  },
  "id": "cgpm6cb36ss66b9g6ti38b9k6pgm6bb269j3ab9o64om8d9n6gp34p356c",
  "start": {
   "date": "2026-12-10"
  },
  "summary": "오전 11:40출발/ 긴자(오남혜권사) 목회자 및 직원 식사"
 },
 {
  "end": {
   "dateTime": "2026-12-10T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0cj7qnv47e010pufb6o4osm2rl_20261210T020000Z",
  "start": {
   "dateTime": "2026-12-10T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-11T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20261211T050000Z",
  "start": {
   "dateTime": "2026-12-11T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2026-12-11T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0of3e91amhdcrkl7kmorv1h9la_20261211T100000Z",
  "start": {
   "dateTime": "2026-12-11T19:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-11T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20261211T113000Z",
  "start": {
   "dateTime": "2026-12-11T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2026-12-12T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20261212T003000Z",
  "start": {
   "dateTime": "2026-12-12T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2026-12-12T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6cp6ap9p6hgj6b9ocorjcb9kccojcb9o6ti3gbb668rj0p9nccpj2chg6s",
  "start": {
   "dateTime": "2026-12-12T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "1,4교구 목자수양회 / 최신권 목사"
 },
 {
  "end": {
   "dateTime": "2026-12-12T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6lj3gcpk75im4bb36oqj8b9k68pj6bb26oqm2bb3c9ijic1ic8pj4c1g6c",
  "start": {
   "dateTime": "2026-12-12T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "218목장 예배 / 이승영 목사"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 삼상 2:1-10\n시편: 시 146:5-10\n서신서: 히 11:1-3, 8-16\n복음서: 눅 1:39-56",
  "end": {
   "date": "2026-12-13"
  },
  "id": "11qet195at7vkl9mkee1kfkjhs",
  "start": {
   "date": "2026-12-13"
  },
  "summary": "대림절 셋째주일 · 성서주일/인권주일"
 },
 {
  "end": {
   "date": "2026-12-14"
  },
  "id": "6cqjcpj56hi66b9kchi32b9k6dim6b9ockp38bb664rj4ohm70r30eb4c4",
  "start": {
   "date": "2026-12-13"
  },
  "summary": "농천교회 원로장로 추대식 설교"
 },
 {
  "end": {
   "date": "2026-12-14"
  },
  "id": "75crl2vskbbqijqusr7dlr5brg",
  "start": {
   "date": "2026-12-13"
  },
  "summary": "한동현 전도사 부임"
 },
 {
  "end": {
   "dateTime": "2026-12-13T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "292aslhh5jjptpilv8ked4slgf",
  "start": {
   "dateTime": "2026-12-13T10:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "322목장 예배"
 },
 {
  "end": {
   "dateTime": "2026-12-13T11:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1qmln0mijdep910ubkfsj5jqjf_20261213T013000Z",
  "start": {
   "dateTime": "2026-12-13T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "신임직분자교육"
 },
 {
  "end": {
   "dateTime": "2026-12-13T13:40:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "2hsnr6ka69hmp732rrij662js9",
  "start": {
   "dateTime": "2026-12-13T12:40:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "2027 예산 제직회"
 },
 {
  "end": {
   "dateTime": "2026-12-13T13:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6ksjccr3c9gjabb264p38b9kclgjcb9p6kpj6b9n64sj8ohj75imcohjco",
  "start": {
   "dateTime": "2026-12-13T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "236목장/ 이승영 목사"
 },
 {
  "end": {
   "dateTime": "2026-12-13T13:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "ilpil0fi75bc2tp06o037r0hpc",
  "start": {
   "dateTime": "2026-12-13T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "420목장 / 최신권"
 },
 {
  "end": {
   "dateTime": "2026-12-13T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "61ij0dhn6sojebb4ccqj2b9k6hhjcb9o65h32b9gcco68c9pckp3ep3370_20261213T040000Z",
  "start": {
   "dateTime": "2026-12-13T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "유아세례교육/영유아부실"
 },
 {
  "end": {
   "dateTime": "2026-12-13T14:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "2ptj0hq01mdqs4niihckhpg65c_20261213T043000Z",
  "start": {
   "dateTime": "2026-12-13T13:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-13T14:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "44a3mvttsftca0lepsas8hv3rj",
  "start": {
   "dateTime": "2026-12-13T13:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "337목장 예배"
 },
 {
  "end": {
   "dateTime": "2026-12-13T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "49er9nikvqj5v9g7c79aaidiov_20261213T050000Z",
  "start": {
   "dateTime": "2026-12-13T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "신임직분자교육"
 },
 {
  "end": {
   "dateTime": "2026-12-13T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20261213T060000Z",
  "start": {
   "dateTime": "2026-12-13T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2026-12-13T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20261213T063000Z",
  "start": {
   "dateTime": "2026-12-13T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2026-12-13T19:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6lj3adpk69gm4bb460r6ab9k61im2bb274o68bb2cdhm6ohoc5j3cob66c",
  "start": {
   "dateTime": "2026-12-13T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "217목장 모임 / 이승영 목사"
 },
 {
  "end": {
   "dateTime": "2026-12-13T19:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "su5mt0coma7csqhq1vi9u1dirk",
  "start": {
   "dateTime": "2026-12-13T17:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배찬양국 안내팀 / 최신권"
 },
 {
  "end": {
   "date": "2026-12-16"
  },
  "id": "2pvrdajmjtk3lagruq6k3vmv96",
  "start": {
   "date": "2026-12-15"
  },
  "summary": "월차/ 노진수목사 강현주전도사"
 },
 {
  "end": {
   "dateTime": "2026-12-15T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20261215T003000Z",
  "start": {
   "dateTime": "2026-12-15T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2026-12-15T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "61i3eor569h30b9j64rjgb9k6gs3ab9p6gsj4bb164qmccj1chj30cr264",
  "start": {
   "dateTime": "2026-12-15T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "225목장 예배 / 이승영 목사"
 },
 {
  "end": {
   "dateTime": "2026-12-15T19:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "ng62j6peh4inreb8n1k1uo4d9c",
  "start": {
   "dateTime": "2026-12-15T17:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "141목장예배 / 최신권"
 },
 {
  "end": {
   "dateTime": "2026-12-16T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cmap65aqddg3bohjofv6c6fvr1_20261216T010000Z",
  "start": {
   "dateTime": "2026-12-16T10:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-16T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20261216T020000Z",
  "start": {
   "dateTime": "2026-12-16T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2026-12-16T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "trhpntegk09gmvmo9u9frk773s",
  "start": {
   "dateTime": "2026-12-16T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "식사 / 최신권 손하람"
 },
 {
  "end": {
   "dateTime": "2026-12-16T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20261216T034500Z",
  "start": {
   "dateTime": "2026-12-16T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2026-12-16T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20261216T110000Z",
  "start": {
   "dateTime": "2026-12-16T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "date": "2026-12-18"
  },
  "id": "3hphi8fquvstv18s306ir5g97n_20261217",
  "start": {
   "date": "2026-12-17"
  },
  "summary": "생신/ 김미정사모님"
 },
 {
  "end": {
   "date": "2026-12-18"
  },
  "id": "4a4vrntb2i1qqf6ahcigghhm11",
  "start": {
   "date": "2026-12-17"
  },
  "summary": "오전11시/ 임마누엘교회 하이세 연구소"
 },
 {
  "end": {
   "date": "2026-12-18"
  },
  "id": "4vonjmi2urfe21jsi0kkeo6440",
  "start": {
   "date": "2026-12-17"
  },
  "summary": "오후3시/ 경기노회 인사위원회 / 한신교회"
 },
 {
  "end": {
   "date": "2026-12-18"
  },
  "id": "u0vkimbo0epcb6552beakiuo5g",
  "start": {
   "date": "2026-12-17"
  },
  "summary": "월차 / 최신권"
 },
 {
  "end": {
   "dateTime": "2026-12-17T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0cj7qnv47e010pufb6o4osm2rl_20261217T020000Z",
  "start": {
   "dateTime": "2026-12-17T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-18T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20261218T050000Z",
  "start": {
   "dateTime": "2026-12-18T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2026-12-18T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0of3e91amhdcrkl7kmorv1h9la_20261218T100000Z",
  "start": {
   "dateTime": "2026-12-18T19:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-18T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20261218T113000Z",
  "start": {
   "dateTime": "2026-12-18T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2026-12-19T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20261219T003000Z",
  "start": {
   "dateTime": "2026-12-19T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2026-12-19T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1e3gdpuo15fhkqd2r2885rm0r5",
  "start": {
   "dateTime": "2026-12-19T10:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "봉사국 송년회 / 기도"
 },
 {
  "end": {
   "dateTime": "2026-12-19T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "ckqm6d9j6di38b9g64rjgb9k64o3ibb16ph3gb9n74s6cc1mcorjcp9icg",
  "start": {
   "dateTime": "2026-12-19T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "2교구 목자수양회 / 이승영 목사"
 },
 {
  "end": {
   "dateTime": "2026-12-19T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "5gs3tdfve77m8nbqfvt44gbslv",
  "start": {
   "dateTime": "2026-12-19T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "성탄발표회 리허설 "
 },
 {
  "end": {
   "dateTime": "2026-12-19T18:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6kbj1age406aioclmhg0i66eu3",
  "start": {
   "dateTime": "2026-12-19T17:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "할렐루야 찬양대 송년파티"
 },
 {
  "end": {
   "date": "2026-12-21"
  },
  "id": "2erg9os3qq8207aep4tdmodtqi",
  "start": {
   "date": "2026-12-20"
  },
  "summary": "목장방학"
 },
 {
  "end": {
   "date": "2026-12-21"
  },
  "id": "4hmhq54tp2kfu6r9ksrmpg3f2u",
  "start": {
   "date": "2026-12-20"
  },
  "summary": "오후2시/ 성탄 발표회 "
 },
 {
  "end": {
   "date": "2026-12-21"
  },
  "id": "cpi62or46lgj8bb16hi36b9k6pj3ab9pc5gj0b9i6spm4cpocgsjep9kc8",
  "start": {
   "date": "2026-12-20"
  },
  "summary": "목회자 식사 / 김주옥집사 섬김 / 성탄축제후 교회출발 / 6시 30분 식사"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 40:1-11\n시편: 시 80:1-7, 17-19\n서신서: 빌 4:4-7\n복음서: 눅 1:57-66",
  "end": {
   "date": "2026-12-20"
  },
  "id": "mf1qopqj6lu3f1gv2vfil6jf54",
  "start": {
   "date": "2026-12-20"
  },
  "summary": "대림절 넷째주일"
 },
 {
  "end": {
   "dateTime": "2026-12-20T11:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1qmln0mijdep910ubkfsj5jqjf_20261220T013000Z",
  "start": {
   "dateTime": "2026-12-20T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "신임직분자교육"
 },
 {
  "end": {
   "dateTime": "2026-12-20T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "61ij0dhn6sojebb4ccqj2b9k6hhjcb9o65h32b9gcco68c9pckp3ep3370_20261220T040000Z",
  "start": {
   "dateTime": "2026-12-20T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "유아세례교육 및 문답/영유아부실"
 },
 {
  "end": {
   "dateTime": "2026-12-20T14:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "2ptj0hq01mdqs4niihckhpg65c_20261220T043000Z",
  "start": {
   "dateTime": "2026-12-20T13:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "dateTime": "2026-12-20T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "49er9nikvqj5v9g7c79aaidiov_20261220T050000Z",
  "start": {
   "dateTime": "2026-12-20T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "신임직분자교육"
 },
 {
  "end": {
   "dateTime": "2026-12-20T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20261220T060000Z",
  "start": {
   "dateTime": "2026-12-20T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "end": {
   "date": "2026-12-23"
  },
  "id": "c4p6ac1jcdi30bb2c9ij0b9kcgqjibb16gqm8b9k6ti3ce9hc4qm2p1i60",
  "start": {
   "date": "2026-12-22"
  },
  "summary": "월차 / 이승영 목사, 임이슬 전도사"
 },
 {
  "end": {
   "dateTime": "2026-12-22T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20261222T003000Z",
  "start": {
   "dateTime": "2026-12-22T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2026-12-24"
  },
  "id": "3u0jj9ki1basormh5iaibb29s9",
  "start": {
   "date": "2026-12-23"
  },
  "summary": "점심약속"
 },
 {
  "end": {
   "dateTime": "2026-12-23T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20261223T020000Z",
  "start": {
   "dateTime": "2026-12-23T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2026-12-23T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "77k6olfp5s2ge08diinhomqm6s_20261223T030000Z",
  "start": {
   "dateTime": "2026-12-23T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요 중보 기도회"
 },
 {
  "end": {
   "dateTime": "2026-12-23T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20261223T034500Z",
  "start": {
   "dateTime": "2026-12-23T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2026-12-23T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20261223T110000Z",
  "start": {
   "dateTime": "2026-12-23T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회 목회자들의 성탄 play list/까페"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 12:1-6\n시편: 시 96\n서신서: 딛 3:3-7\n복음서: 눅 2:1-20",
  "end": {
   "date": "2026-12-24"
  },
  "id": "ti81009gbmfhs4q8h7t07mk2ak",
  "start": {
   "date": "2026-12-24"
  },
  "summary": "성탄전야"
 },
 {
  "end": {
   "dateTime": "2026-12-24T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0cj7qnv47e010pufb6o4osm2rl_20261029T020000Z",
  "start": {
   "dateTime": "2026-12-24T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "목자 사역자 10주 교육"
 },
 {
  "end": {
   "date": "2026-12-26"
  },
  "id": "6dj34pj56cr66b9gc8q66b9k6cr30b9pc4o32bb2cor6cphnccoj4oj26g",
  "start": {
   "date": "2026-12-25"
  },
  "summary": "목자 사역국  카드 양말 보내기"
 },
 {
  "end": {
   "date": "2026-12-26"
  },
  "id": "6os6cohockqjabb5cdh32b9k75hjib9o6csm6b9hcgqj2dj36csj6p9nc4",
  "start": {
   "date": "2026-12-25"
  },
  "summary": "유아세례/성탄절"
 },
 {
  "end": {
   "date": "2026-12-26"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20261225T050000Z",
  "start": {
   "date": "2026-12-25"
  },
  "summary": "오후2시/ 보바스 예배  담임목사"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 11:1-9\n시편: 시 97; 98\n서신서: 히 1:1-12\n복음서: 요 1:6-18",
  "end": {
   "date": "2026-12-25"
  },
  "id": "k8m7cj1oh217fpjci87shk1ngs",
  "start": {
   "date": "2026-12-25"
  },
  "summary": "성탄일"
 },
 {
  "end": {
   "dateTime": "2026-12-26T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20261226T003000Z",
  "start": {
   "dateTime": "2026-12-26T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2026-12-26T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "c9ijcdhichimab9o6sojcb9k6ko6ab9o6dgj4bb670rjepb674rmcophcg",
  "start": {
   "dateTime": "2026-12-26T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "3교구 목자수양회 / 안정규 목사"
 },
 {
  "end": {
   "date": "2026-12-28"
  },
  "id": "34b7pd4uh70epbldngrvhnbur2",
  "start": {
   "date": "2026-12-27"
  },
  "summary": "2027년 예산 공동의회"
 },
 {
  "end": {
   "date": "2026-12-28"
  },
  "id": "4r2ipq4lkl3v1lusaamo98a0p0",
  "start": {
   "date": "2026-12-27"
  },
  "summary": "오후 1:45/ 신도회 자치회 신구임원 교육"
 },
 {
  "end": {
   "date": "2026-12-28"
  },
  "id": "6cojaob374oj8bb160p64b9kc5hjgb9pccp30bb56dgjceb460ojad9i70",
  "start": {
   "date": "2026-12-27"
  },
  "summary": "3부 예배시/ 원로장로 추대예식/ 명예권사 명예집사 임명 "
 },
 {
  "end": {
   "date": "2026-12-28"
  },
  "id": "9mfmsc4t53fgsv084gmdq73e7j_20261227",
  "start": {
   "date": "2026-12-27"
  },
  "summary": "1시30분 교육국/ 정기모임(26결산모임)"
 },
 {
  "end": {
   "date": "2026-12-28"
  },
  "id": "cgtbp3edplecpt721oief9t6o5_20261220",
  "start": {
   "date": "2026-12-27"
  },
  "summary": "3부 예배후/ 새가족부 모임 "
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 출 1:15-2:10\n시편: 시 148\n서신서: 딤후 1:3-14\n복음서: 눅 2:22-35",
  "end": {
   "date": "2026-12-27"
  },
  "id": "tjpjks7s7op2j1mn16ea17j5ac",
  "start": {
   "date": "2026-12-27"
  },
  "summary": "성탄절 첫째주일 · 송년주일"
 },
 {
  "end": {
   "dateTime": "2026-12-27T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20261227T060000Z",
  "start": {
   "dateTime": "2026-12-27T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2026-12-27T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20261227T063000Z",
  "start": {
   "dateTime": "2026-12-27T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2026-12-29"
  },
  "id": "2803h51gtvqbu98nkb2tkk0sh2",
  "start": {
   "date": "2026-12-28"
  },
  "summary": "청소년부/ 고3 졸업여행(강릉) 임이슬전도사, 이진원장로"
 },
 {
  "end": {
   "dateTime": "2026-12-29T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20261229T003000Z",
  "start": {
   "dateTime": "2026-12-29T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2026-12-30T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20261230T020000Z",
  "start": {
   "dateTime": "2026-12-30T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2026-12-30T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20261230T034500Z",
  "start": {
   "dateTime": "2026-12-30T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2026-12-30T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20261230T110000Z",
  "start": {
   "dateTime": "2026-12-30T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2026-12-31T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20261231T020000Z",
  "start": {
   "dateTime": "2026-12-31T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 전 3:1-15\n시편: 시 8; 117\n서신서: 고후 6:1-10\n복음서: 눅 5:33-39",
  "end": {
   "date": "2027-01-01"
  },
  "id": "1ti9acmd6hif53st5a02elpk6o",
  "start": {
   "date": "2027-01-01"
  },
  "summary": "섣달 그믐날 저녁 / 새해첫날"
 },
 {
  "end": {
   "dateTime": "2027-01-01T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270101T050000Z",
  "start": {
   "dateTime": "2027-01-01T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-01-01T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270101T113000Z",
  "start": {
   "dateTime": "2027-01-01T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-01-02T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270102T003000Z",
  "start": {
   "dateTime": "2027-01-02T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-01-04"
  },
  "id": "2200s01l7k40vpkp3803230cv6",
  "start": {
   "date": "2027-01-03"
  },
  "summary": "희년선포예배, 청지기 임명식"
 },
 {
  "end": {
   "date": "2027-01-04"
  },
  "id": "75hm4db374rjib9o6krj4b9k6cr6ab9o6ks66b9m61j3ic9ocgq3cor16k_20270103",
  "start": {
   "date": "2027-01-03"
  },
  "summary": "점심식사후/ 정기당회"
 },
 {
  "end": {
   "date": "2027-01-04"
  },
  "id": "c5j3ce9hcgp34bb36phj2b9kckrjab9p6hj6cbb66gsm6ohm6grjcd9oco",
  "start": {
   "date": "2027-01-03"
  },
  "summary": "예정/ 청지기 임명식"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 49:1-7\n시편: 시 147:12-20\n서신서: 엡 3:1-13\n복음서: 요 1:29-34",
  "end": {
   "date": "2027-01-03"
  },
  "id": "lkigclur7k12l18230ecd9204s",
  "start": {
   "date": "2027-01-03"
  },
  "summary": "성탄절 둘째주일 · 새해주일/6일:주현일"
 },
 {
  "end": {
   "dateTime": "2027-01-03T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270103T060000Z",
  "start": {
   "dateTime": "2027-01-03T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-01-03T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270103T063000Z",
  "start": {
   "dateTime": "2027-01-03T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-01-09"
  },
  "id": "r6doqvub3l7gp3l0s4deceg8j8",
  "start": {
   "date": "2027-01-04"
  },
  "summary": "신년 특별새벽기도회"
 },
 {
  "end": {
   "dateTime": "2027-01-05T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270105T003000Z",
  "start": {
   "dateTime": "2027-01-05T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-01-06T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270106T020000Z",
  "start": {
   "dateTime": "2027-01-06T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-01-06T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bmpu25c820bs3liuuhfrnpnhh_20270106T030000Z",
  "start": {
   "dateTime": "2027-01-06T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "여신도회 지선교별 정기모임"
 },
 {
  "end": {
   "dateTime": "2027-01-06T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270106T034500Z",
  "start": {
   "dateTime": "2027-01-06T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-01-06T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270106T110000Z",
  "start": {
   "dateTime": "2027-01-06T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-01-07T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270107T020000Z",
  "start": {
   "dateTime": "2027-01-07T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "date": "2027-01-08"
  },
  "id": "b8iqagf40o3m0i5gbdqq10cgrc",
  "start": {
   "date": "2027-01-08"
  },
  "summary": "금요응답의 밤(전도간증 김보영장로·윤미희권사)"
 },
 {
  "end": {
   "dateTime": "2027-01-08T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270108T050000Z",
  "start": {
   "dateTime": "2027-01-08T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-01-08T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270108T113000Z",
  "start": {
   "dateTime": "2027-01-08T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-01-09T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270109T003000Z",
  "start": {
   "dateTime": "2027-01-09T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 출 17:1-7\n시편: 시 72:1-7, 10-14\n서신서: 히 4:14-5:10\n복음서: 마 4:1-11",
  "end": {
   "date": "2027-01-10"
  },
  "id": "cjv1g5n6l6d04t4s9bfs2a1qt0",
  "start": {
   "date": "2027-01-10"
  },
  "summary": "주현절 첫째주일"
 },
 {
  "end": {
   "date": "2027-01-10"
  },
  "id": "rhm8up17nufust1edn31u9a32g",
  "start": {
   "date": "2027-01-10"
  },
  "summary": "성경필사팀 시작 모임"
 },
 {
  "end": {
   "dateTime": "2027-01-10T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270110T060000Z",
  "start": {
   "dateTime": "2027-01-10T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-01-10T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270110T063000Z",
  "start": {
   "dateTime": "2027-01-10T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-01-16"
  },
  "id": "cit1dpb18e3506tlutaemeqb2g",
  "start": {
   "date": "2027-01-11"
  },
  "summary": "신년 특별새벽기도회"
 },
 {
  "end": {
   "dateTime": "2027-01-12T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270112T003000Z",
  "start": {
   "dateTime": "2027-01-12T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-01-13T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270113T020000Z",
  "start": {
   "dateTime": "2027-01-13T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-01-13T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6m81ljfikk1qths9k2c1he0ib9_20270113T030000Z",
  "start": {
   "dateTime": "2027-01-13T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요 중보 기도회"
 },
 {
  "end": {
   "dateTime": "2027-01-13T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270113T034500Z",
  "start": {
   "dateTime": "2027-01-13T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-01-13T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270113T110000Z",
  "start": {
   "dateTime": "2027-01-13T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-01-14T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270114T020000Z",
  "start": {
   "dateTime": "2027-01-14T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-01-15T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270115T050000Z",
  "start": {
   "dateTime": "2027-01-15T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-01-15T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270115T113000Z",
  "start": {
   "dateTime": "2027-01-15T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-01-16T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270116T003000Z",
  "start": {
   "dateTime": "2027-01-16T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-01-18"
  },
  "id": "cgtbp3edplecpt721oief9t6o5_20270117",
  "start": {
   "date": "2027-01-17"
  },
  "summary": "새가족부 모임 "
 },
 {
  "end": {
   "date": "2027-01-21"
  },
  "id": "jbd6pcf3guhbo6puvmh9rfpil4",
  "start": {
   "date": "2027-01-17"
  },
  "summary": "교역자 수련회"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 겔 37:15-23\n시편: 시 40:1-11\n서신서: 엡 2:11-22\n복음서: 마 12:22-32",
  "end": {
   "date": "2027-01-17"
  },
  "id": "k2aelcqg1elbmhigpfsg72f4fo",
  "start": {
   "date": "2027-01-17"
  },
  "summary": "주현절 둘째주일 · 여신도회주일"
 },
 {
  "end": {
   "date": "2027-01-17"
  },
  "id": "p1tbjegiboqe8m0vqr2ip538ig",
  "start": {
   "date": "2027-01-17"
  },
  "summary": "장학금 신청"
 },
 {
  "end": {
   "dateTime": "2027-01-17T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270117T060000Z",
  "start": {
   "dateTime": "2027-01-17T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-01-17T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270117T063000Z",
  "start": {
   "dateTime": "2027-01-17T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-01-19T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270119T003000Z",
  "start": {
   "dateTime": "2027-01-19T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-01-20T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270120T020000Z",
  "start": {
   "dateTime": "2027-01-20T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-01-20T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270120T034500Z",
  "start": {
   "dateTime": "2027-01-20T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-01-20T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270120T110000Z",
  "start": {
   "dateTime": "2027-01-20T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-01-21T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270121T020000Z",
  "start": {
   "dateTime": "2027-01-21T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-01-22T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270122T050000Z",
  "start": {
   "dateTime": "2027-01-22T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-01-22T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270122T113000Z",
  "start": {
   "dateTime": "2027-01-22T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-01-23T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270123T003000Z",
  "start": {
   "dateTime": "2027-01-23T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-01-25"
  },
  "id": "9mfmsc4t53fgsv084gmdq73e7j_20270124",
  "start": {
   "date": "2027-01-24"
  },
  "summary": "1시30분 교육국/ 정기모임"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 왕하 4:1-7\n시편: 시 27:1, 4-9\n서신서: 요일 5:1-12\n복음서: 요 2:1-11",
  "end": {
   "date": "2027-01-24"
  },
  "id": "bkk09hvggpk4g79svlsfltok3o",
  "start": {
   "date": "2027-01-24"
  },
  "summary": "주현절 셋째주일"
 },
 {
  "end": {
   "dateTime": "2027-01-24T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270124T060000Z",
  "start": {
   "dateTime": "2027-01-24T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-01-24T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270124T063000Z",
  "start": {
   "dateTime": "2027-01-24T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-01-26T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270126T003000Z",
  "start": {
   "dateTime": "2027-01-26T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-01-27T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270127T020000Z",
  "start": {
   "dateTime": "2027-01-27T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-01-27T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "77k6olfp5s2ge08diinhomqm6s_20270127T030000Z",
  "start": {
   "dateTime": "2027-01-27T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요 중보 기도회"
 },
 {
  "end": {
   "dateTime": "2027-01-27T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270127T034500Z",
  "start": {
   "dateTime": "2027-01-27T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-01-27T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270127T110000Z",
  "start": {
   "dateTime": "2027-01-27T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-01-28T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270128T020000Z",
  "start": {
   "dateTime": "2027-01-28T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-01-29T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270129T050000Z",
  "start": {
   "dateTime": "2027-01-29T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-01-29T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270129T113000Z",
  "start": {
   "dateTime": "2027-01-29T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "date": "2027-01-31"
  },
  "id": "5lm117178ejn35rpmjh6jodus8",
  "start": {
   "date": "2027-01-30"
  },
  "summary": "유스콰이어/ 정기공연(1층카페)"
 },
 {
  "end": {
   "dateTime": "2027-01-30T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270130T003000Z",
  "start": {
   "dateTime": "2027-01-30T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 44:1-8\n시편: 시 15\n서신서: 행 5:27-42\n복음서: 마 11:2-15",
  "end": {
   "date": "2027-01-31"
  },
  "id": "orqj15h5sf8pfocj2lc390ggu4",
  "start": {
   "date": "2027-01-31"
  },
  "summary": "주현절 넷째주일"
 },
 {
  "end": {
   "dateTime": "2027-01-31T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270131T060000Z",
  "start": {
   "dateTime": "2027-01-31T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-01-31T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270131T063000Z",
  "start": {
   "dateTime": "2027-01-31T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-02-02T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270202T003000Z",
  "start": {
   "dateTime": "2027-02-02T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-02-03T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270203T020000Z",
  "start": {
   "dateTime": "2027-02-03T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-02-03T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bmpu25c820bs3liuuhfrnpnhh_20270203T030000Z",
  "start": {
   "dateTime": "2027-02-03T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "여신도회 지선교별 정기모임"
 },
 {
  "end": {
   "dateTime": "2027-02-03T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270203T034500Z",
  "start": {
   "dateTime": "2027-02-03T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-02-03T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270203T110000Z",
  "start": {
   "dateTime": "2027-02-03T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-02-04T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270204T020000Z",
  "start": {
   "dateTime": "2027-02-04T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-02-05T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270205T050000Z",
  "start": {
   "dateTime": "2027-02-05T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-02-05T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270205T113000Z",
  "start": {
   "dateTime": "2027-02-05T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-02-06T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270206T003000Z",
  "start": {
   "dateTime": "2027-02-06T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 61:1-9\n시편: 시 112:1-10\n서신서: 행 4:5-12\n복음서: 눅 4:16-30",
  "end": {
   "date": "2027-02-07"
  },
  "id": "0a35uvd2c4v5f5qtbajm9fbkjg",
  "start": {
   "date": "2027-02-07"
  },
  "summary": "주현절 다섯째주일 · 해외선교주일/설주일"
 },
 {
  "end": {
   "date": "2027-02-08"
  },
  "id": "75hm4db374rjib9o6krj4b9k6cr6ab9o6ks66b9m61j3ic9ocgq3cor16k_20270207",
  "start": {
   "date": "2027-02-07"
  },
  "summary": "점심식사후/ 정기당회"
 },
 {
  "end": {
   "dateTime": "2027-02-07T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270207T060000Z",
  "start": {
   "dateTime": "2027-02-07T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-02-07T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270207T063000Z",
  "start": {
   "dateTime": "2027-02-07T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-02-09T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270209T003000Z",
  "start": {
   "dateTime": "2027-02-09T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 욜 2:12-18\n시편: 시 5\n서신서: 고후 5:20-6:2\n복음서: 마 6:1-6, 16-18",
  "end": {
   "date": "2027-02-10"
  },
  "id": "gb5751oqoj5d9hkqdac0oli6u4",
  "start": {
   "date": "2027-02-10"
  },
  "summary": "사순절 성회 수요일"
 },
 {
  "end": {
   "dateTime": "2027-02-10T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270210T020000Z",
  "start": {
   "dateTime": "2027-02-10T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-02-10T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6m81ljfikk1qths9k2c1he0ib9_20270210T030000Z",
  "start": {
   "dateTime": "2027-02-10T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요 중보 기도회"
 },
 {
  "end": {
   "dateTime": "2027-02-10T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270210T034500Z",
  "start": {
   "dateTime": "2027-02-10T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-02-10T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270210T110000Z",
  "start": {
   "dateTime": "2027-02-10T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-02-11T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270211T020000Z",
  "start": {
   "dateTime": "2027-02-11T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "date": "2027-02-14"
  },
  "id": "d5euaimdq1gqbn0af4nbreud3o",
  "start": {
   "date": "2027-02-12"
  },
  "summary": "청년부 겨울수련회"
 },
 {
  "end": {
   "dateTime": "2027-02-12T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270212T050000Z",
  "start": {
   "dateTime": "2027-02-12T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-02-12T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270212T113000Z",
  "start": {
   "dateTime": "2027-02-12T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-02-13T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270213T003000Z",
  "start": {
   "dateTime": "2027-02-13T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 욜 2:12-17\n시편: 시 32\n서신서: 딤후 2:11-13\n복음서: 눅 9:51-62",
  "end": {
   "date": "2027-02-14"
  },
  "id": "p7drh10a3setv6rrnscufeekek",
  "start": {
   "date": "2027-02-14"
  },
  "summary": "사순절 첫째주일 · 신학교육주일"
 },
 {
  "end": {
   "dateTime": "2027-02-14T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270214T060000Z",
  "start": {
   "dateTime": "2027-02-14T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-02-14T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270214T063000Z",
  "start": {
   "dateTime": "2027-02-14T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-02-16T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270216T003000Z",
  "start": {
   "dateTime": "2027-02-16T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-02-17T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270217T020000Z",
  "start": {
   "dateTime": "2027-02-17T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-02-17T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270217T034500Z",
  "start": {
   "dateTime": "2027-02-17T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-02-17T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270217T110000Z",
  "start": {
   "dateTime": "2027-02-17T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-02-18T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270218T020000Z",
  "start": {
   "dateTime": "2027-02-18T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-02-19T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270219T050000Z",
  "start": {
   "dateTime": "2027-02-19T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-02-19T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270219T113000Z",
  "start": {
   "dateTime": "2027-02-19T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-02-20T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270220T003000Z",
  "start": {
   "dateTime": "2027-02-20T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-02-22"
  },
  "id": "cgtbp3edplecpt721oief9t6o5_20270221",
  "start": {
   "date": "2027-02-21"
  },
  "summary": "새가족부 모임 "
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 렘 31:10-14\n시편: 시 121\n서신서: 벧전 2:18-25\n복음서: 눅 15:1-10",
  "end": {
   "date": "2027-02-21"
  },
  "id": "e8cck2hmsicd0qk4q7d1j1q0h8",
  "start": {
   "date": "2027-02-21"
  },
  "summary": "사순절 둘째주일"
 },
 {
  "end": {
   "date": "2027-02-21"
  },
  "id": "i3ou09b2epgq01ipo3k4jvmnd8",
  "start": {
   "date": "2027-02-21"
  },
  "summary": "상반기 장학생 장학증서 수여"
 },
 {
  "end": {
   "date": "2027-02-21"
  },
  "id": "likituo87fn0erd22enj3o5nkg",
  "start": {
   "date": "2027-02-21"
  },
  "summary": "목장개강"
 },
 {
  "end": {
   "dateTime": "2027-02-21T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270221T060000Z",
  "start": {
   "dateTime": "2027-02-21T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-02-21T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270221T063000Z",
  "start": {
   "dateTime": "2027-02-21T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-02-27"
  },
  "id": "ikk134icvse3kakn0omvub7pks",
  "start": {
   "date": "2027-02-22"
  },
  "summary": "이음세대 주관 특별새벽기도회"
 },
 {
  "end": {
   "dateTime": "2027-02-23T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270223T003000Z",
  "start": {
   "dateTime": "2027-02-23T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-02-24T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270224T020000Z",
  "start": {
   "dateTime": "2027-02-24T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-02-24T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "77k6olfp5s2ge08diinhomqm6s_20270224T030000Z",
  "start": {
   "dateTime": "2027-02-24T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요 중보 기도회"
 },
 {
  "end": {
   "dateTime": "2027-02-24T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270224T034500Z",
  "start": {
   "dateTime": "2027-02-24T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-02-24T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270224T110000Z",
  "start": {
   "dateTime": "2027-02-24T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "date": "2027-02-26"
  },
  "id": "cosmapb5clim2bb3ckpjeb9k60om4bb261i62bb560q38c1j61j3adhk6c",
  "start": {
   "date": "2027-02-25"
  },
  "summary": "남원제일교회/ 도약 세미나"
 },
 {
  "end": {
   "dateTime": "2027-02-25T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270225T020000Z",
  "start": {
   "dateTime": "2027-02-25T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-02-26T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270226T050000Z",
  "start": {
   "dateTime": "2027-02-26T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-02-26T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270226T113000Z",
  "start": {
   "dateTime": "2027-02-26T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-02-27T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270227T003000Z",
  "start": {
   "dateTime": "2027-02-27T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 호 14:1-9\n시편: 시 95\n서신서: 요일 1:8-2:6\n복음서: 눅 15:11-32",
  "end": {
   "date": "2027-02-28"
  },
  "id": "3ebm5gh01nuucn0v6thidbj1j4",
  "start": {
   "date": "2027-02-28"
  },
  "summary": "사순절 셋째주일 · 3·1절 기념주일"
 },
 {
  "end": {
   "date": "2027-03-01"
  },
  "id": "9mfmsc4t53fgsv084gmdq73e7j_20270228",
  "start": {
   "date": "2027-02-28"
  },
  "summary": "1시30분 교육국/ 정기모임"
 },
 {
  "end": {
   "dateTime": "2027-02-28T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270228T060000Z",
  "start": {
   "dateTime": "2027-02-28T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-02-28T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270228T063000Z",
  "start": {
   "dateTime": "2027-02-28T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-03-01"
  },
  "id": "60goavepbocjr4c3oguveci5hk",
  "start": {
   "date": "2027-03-01"
  },
  "summary": "3.1절 기념 등반대회"
 },
 {
  "end": {
   "dateTime": "2027-03-02T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270302T003000Z",
  "start": {
   "dateTime": "2027-03-02T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-03-03T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270303T020000Z",
  "start": {
   "dateTime": "2027-03-03T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-03-03T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bmpu25c820bs3liuuhfrnpnhh_20270303T030000Z",
  "start": {
   "dateTime": "2027-03-03T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "여신도회 지선교별 정기모임"
 },
 {
  "end": {
   "dateTime": "2027-03-03T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270303T034500Z",
  "start": {
   "dateTime": "2027-03-03T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-03-03T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270303T110000Z",
  "start": {
   "dateTime": "2027-03-03T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-03-04T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270304T020000Z",
  "start": {
   "dateTime": "2027-03-04T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-03-05T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270305T050000Z",
  "start": {
   "dateTime": "2027-03-05T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-03-05T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270305T113000Z",
  "start": {
   "dateTime": "2027-03-05T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "date": "2027-03-07"
  },
  "id": "60sj0dr5cgo6ab9i70ojeb9k71hmcb9pcgpj8bb268s62or3cpj32cpmcc_20270306",
  "start": {
   "date": "2027-03-06"
  },
  "summary": "온가족 새벽기도회"
 },
 {
  "end": {
   "dateTime": "2027-03-06T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270306T003000Z",
  "start": {
   "dateTime": "2027-03-06T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-03-08"
  },
  "id": "75hm4db374rjib9o6krj4b9k6cr6ab9o6ks66b9m61j3ic9ocgq3cor16k_20270307",
  "start": {
   "date": "2027-03-07"
  },
  "summary": "점심식사후/ 정기당회"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 63:1-6\n시편: 시 23\n서신서: 롬 8:18-27\n복음서: 요 16:25-33",
  "end": {
   "date": "2027-03-07"
  },
  "id": "ijgg0v98d5b3k95neqsvpssrns",
  "start": {
   "date": "2027-03-07"
  },
  "summary": "사순절 넷째주일 · 총회순교자기념주일"
 },
 {
  "end": {
   "date": "2027-03-07"
  },
  "id": "mu8uo2hkaepnv2af9c3ss929vo",
  "start": {
   "date": "2027-03-07"
  },
  "summary": "봄학기 성경공부 및 제자훈련"
 },
 {
  "end": {
   "dateTime": "2027-03-07T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270307T060000Z",
  "start": {
   "dateTime": "2027-03-07T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-03-07T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270307T063000Z",
  "start": {
   "dateTime": "2027-03-07T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-03-09T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270309T003000Z",
  "start": {
   "dateTime": "2027-03-09T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-03-10T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270310T020000Z",
  "start": {
   "dateTime": "2027-03-10T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-03-10T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6m81ljfikk1qths9k2c1he0ib9_20270310T030000Z",
  "start": {
   "dateTime": "2027-03-10T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요 중보 기도회"
 },
 {
  "end": {
   "dateTime": "2027-03-10T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270310T034500Z",
  "start": {
   "dateTime": "2027-03-10T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-03-10T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270310T110000Z",
  "start": {
   "dateTime": "2027-03-10T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-03-11T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270311T020000Z",
  "start": {
   "dateTime": "2027-03-11T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-03-12T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270312T050000Z",
  "start": {
   "dateTime": "2027-03-12T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-03-12T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270312T113000Z",
  "start": {
   "dateTime": "2027-03-12T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-03-13T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270313T003000Z",
  "start": {
   "dateTime": "2027-03-13T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 레 16:1-10, 20-22\n시편: 시 31:9-16\n서신서: 히 9:11-15\n복음서: 요 11:47-57",
  "end": {
   "date": "2027-03-14"
  },
  "id": "qpgvsrl6poc9jfgp4r2v62re6k",
  "start": {
   "date": "2027-03-14"
  },
  "summary": "사순절 다섯째주일 · 청년주일"
 },
 {
  "end": {
   "dateTime": "2027-03-14T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270314T060000Z",
  "start": {
   "dateTime": "2027-03-14T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-03-14T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270314T063000Z",
  "start": {
   "dateTime": "2027-03-14T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-03-16T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270316T003000Z",
  "start": {
   "dateTime": "2027-03-16T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-03-17T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270317T020000Z",
  "start": {
   "dateTime": "2027-03-17T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-03-17T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270317T034500Z",
  "start": {
   "dateTime": "2027-03-17T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-03-17T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270317T110000Z",
  "start": {
   "dateTime": "2027-03-17T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "end": {
   "dateTime": "2027-03-18T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270318T020000Z",
  "start": {
   "dateTime": "2027-03-18T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "end": {
   "dateTime": "2027-03-19T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270319T050000Z",
  "start": {
   "dateTime": "2027-03-19T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-03-19T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270319T113000Z",
  "start": {
   "dateTime": "2027-03-19T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "end": {
   "dateTime": "2027-03-20T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270320T003000Z",
  "start": {
   "dateTime": "2027-03-20T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-03-22"
  },
  "id": "cgtbp3edplecpt721oief9t6o5_20270321",
  "start": {
   "date": "2027-03-21"
  },
  "summary": "새가족부 모임 "
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 삼하 6:12-19\n시편: 시 118:1-2, 19-29\n서신서: 히 12:18-24\n복음서: 막 11:1-10",
  "end": {
   "date": "2027-03-21"
  },
  "id": "vil0bcr736tujf6al9dp0e6el8",
  "start": {
   "date": "2027-03-21"
  },
  "summary": "종려주일"
 },
 {
  "end": {
   "dateTime": "2027-03-21T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270321T060000Z",
  "start": {
   "dateTime": "2027-03-21T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-03-21T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270321T063000Z",
  "start": {
   "dateTime": "2027-03-21T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-03-27"
  },
  "id": "kj43ptg7snnq3qindo23d3ks20",
  "start": {
   "date": "2027-03-22"
  },
  "summary": "고난주간 특별새벽기도회"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 렘 7:1-15\n시편: 시 36:5-10\n서신서: 행 7:14-53\n복음서: 눅 19:11-18",
  "end": {
   "date": "2027-03-22"
  },
  "id": "knnhk8dhkhftf5s3co20m6pmh0",
  "start": {
   "date": "2027-03-22"
  },
  "summary": "고난주간 월요일"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 5:1-7\n시편: 시 17:1-14\n서신서: 고전 2:1-10\n복음서: 눅 20:9-19",
  "end": {
   "date": "2027-03-23"
  },
  "id": "k6qo21b7o40fjko6p7smp572gc",
  "start": {
   "date": "2027-03-23"
  },
  "summary": "고난주간 화요일"
 },
 {
  "end": {
   "dateTime": "2027-03-23T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270323T003000Z",
  "start": {
   "dateTime": "2027-03-23T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 렘 22:1-9\n시편: 시 70\n서신서: 히 9:23-28\n복음서: 눅 21:5-19",
  "end": {
   "date": "2027-03-24"
  },
  "id": "oksk08fk9g2s5taaio368r2ndk",
  "start": {
   "date": "2027-03-24"
  },
  "summary": "고난주간 수요일"
 },
 {
  "end": {
   "dateTime": "2027-03-24T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270324T020000Z",
  "start": {
   "dateTime": "2027-03-24T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-03-24T12:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "77k6olfp5s2ge08diinhomqm6s_20270324T030000Z",
  "start": {
   "dateTime": "2027-03-24T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요 중보 기도회"
 },
 {
  "end": {
   "dateTime": "2027-03-24T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270324T034500Z",
  "start": {
   "dateTime": "2027-03-24T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-03-24T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270324T110000Z",
  "start": {
   "dateTime": "2027-03-24T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 출 12:21-28\n시편: 시 116:1-2, 12-19\n서신서: 히 8:1-6\n복음서: 눅 22:7-23",
  "end": {
   "date": "2027-03-25"
  },
  "id": "tieu1lkq0d5nc1dqs0pv3uqu4s",
  "start": {
   "date": "2027-03-25"
  },
  "summary": "고난주간 세족목요일"
 },
 {
  "end": {
   "dateTime": "2027-03-25T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6koj6p9lcos6abb36cq68b9kckq66bb268p30bb5c5j64e1ncdgm6d1pcc_20270325T020000Z",
  "start": {
   "dateTime": "2027-03-25T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "전도팀 모임"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 출 14:8-14\n시편: 시 22\n서신서: 골 2:8-15\n복음서: 눅 23:33-49",
  "end": {
   "date": "2027-03-26"
  },
  "id": "ds84sclamlt73ff83sq4lrt7o4",
  "start": {
   "date": "2027-03-26"
  },
  "summary": "고난주간 성 금요일"
 },
 {
  "end": {
   "dateTime": "2027-03-26T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cor30p1m74oj0b9l68sj4b9k6dijibb16gqj4bb568s3cdj260o3aphg68_20270326T050000Z",
  "start": {
   "dateTime": "2027-03-26T14:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스 환자심방/ 이종선목사"
 },
 {
  "end": {
   "dateTime": "2027-03-26T21:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "79a55r6fe4e4gmhfk16tmv3bpd_20270326T113000Z",
  "start": {
   "dateTime": "2027-03-26T20:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "금요 응답의 밤"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 사 25:6-9\n시편: 시 143\n서신서: 고전 5:6-8\n복음서: 눅 24:13-49",
  "end": {
   "date": "2027-03-27"
  },
  "id": "59o6aecmb56d9ir3hf9prksbbk",
  "start": {
   "date": "2027-03-27"
  },
  "summary": "고난주간 부활전야"
 },
 {
  "end": {
   "date": "2027-03-27"
  },
  "id": "s228897ob9f3fhtg14v4v6sbe0",
  "start": {
   "date": "2027-03-27"
  },
  "summary": "세례문답"
 },
 {
  "end": {
   "dateTime": "2027-03-27T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "05me3r7vcbdn0toh5gth6a3i69_20270327T003000Z",
  "start": {
   "dateTime": "2027-03-27T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-03-29"
  },
  "id": "9mfmsc4t53fgsv084gmdq73e7j_20270328",
  "start": {
   "date": "2027-03-28"
  },
  "summary": "1시30분 교육국/ 정기모임"
 },
 {
  "description": "[2027년 예배력 · 한국기독교장로회]\n구약: 출 14:15-31\n시편: 시 118:14-24\n서신서: 계 1:10-18\n복음서: 눅 23:50-24:12",
  "end": {
   "date": "2027-03-28"
  },
  "id": "f06aciu6qfnhq1qrk7unmln9mo",
  "start": {
   "date": "2027-03-28"
  },
  "summary": "부활주일 · 제주 4·3기념주일"
 },
 {
  "end": {
   "date": "2027-03-28"
  },
  "id": "nfbnt4tjg3ai0a1p6b6qo39fu0",
  "start": {
   "date": "2027-03-28"
  },
  "summary": "세례예식 성찬예식"
 },
 {
  "end": {
   "dateTime": "2027-03-28T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "7l4hhq95f9l2iafbf1tpceh2hq_20270328T060000Z",
  "start": {
   "dateTime": "2027-03-28T15:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "보바스병원예배"
 },
 {
  "description": " ",
  "end": {
   "dateTime": "2027-03-28T16:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "chh64cpg6or34b9l70s66b9k6cpm8bb2cpi34b9occq3cc9l74s68d1kcg_20270328T063000Z",
  "start": {
   "dateTime": "2027-03-28T15:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "dateTime": "2027-03-30T10:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "6pj6acpncgr3gb9oc5gjab9k6gp30bb26oq6abb6cgq38opmc9i68opp64_20270330T003000Z",
  "start": {
   "dateTime": "2027-03-30T09:30:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "회의"
 },
 {
  "end": {
   "date": "2027-03-31"
  },
  "id": "n6ta9f47telhrm7h0sp45rutp4",
  "start": {
   "date": "2027-03-31"
  },
  "summary": "상반기 청년부 별빛식탁"
 },
 {
  "end": {
   "dateTime": "2027-03-31T12:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "1oaapre88n073abvar9v7v2qtn_20270331T020000Z",
  "start": {
   "dateTime": "2027-03-31T11:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "예배"
 },
 {
  "end": {
   "dateTime": "2027-03-31T13:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "cgqj4p9gc5ijib9j71gj8b9k6ph38bb261ijeb9k6dj64dpn60rmcp9h60_20270331T034500Z",
  "start": {
   "dateTime": "2027-03-31T12:45:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "하가다 성경암송"
 },
 {
  "end": {
   "dateTime": "2027-03-31T21:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "id": "0bfse983v2r6q96og3pkp30soq_20270331T110000Z",
  "start": {
   "dateTime": "2027-03-31T20:00:00+09:00",
   "timeZone": "Asia/Seoul"
  },
  "summary": "수요밤 기도회/까페"
 }
];

// 구글 캘린더 일정을 앱 일정 형식으로 바꿈
//  - 종일 일정: start.date ~ end.date(제외) → end 하루 전까지 펼침 (end가 start와 같으면 그날 하루)
//  - 시간 일정: start.dateTime / end.dateTime → 날짜 + HH:MM
const GoogleCalendar = (() => {
  const events = [];
  const byDate = {};
  function parse() {
    for (const e of GOOGLE_CALENDAR_RAW) {
      const s = e.start || {}, en = e.end || {};
      const title = (e.summary || '(제목 없음)').trim() || '(제목 없음)';
      const base = {
        gid: e.id, google: true, readonly: true, source: GOOGLE_CALENDAR_SOURCE,
        title, place: '', note: e.description || ''
      };
      if (s.date) {
        let last = en.date ? D.add(en.date, -1) : s.date; // end는 제외 날짜
        if (last < s.date) last = s.date;
        let k = s.date, guard = 0;
        while (k <= last && guard < 400) {
          const ev = { ...base, id: 'g-' + e.id + '@' + k, date: k, allDay: true, start: null, end: null, multi: last > s.date };
          events.push(ev); (byDate[k] = byDate[k] || []).push(ev);
          k = D.add(k, 1); guard++;
        }
      } else if (s.dateTime) {
        const date = s.dateTime.slice(0, 10);
        const start = s.dateTime.slice(11, 16);
        const endDate = en.dateTime ? en.dateTime.slice(0, 10) : date;
        let end = en.dateTime ? en.dateTime.slice(11, 16) : '';
        if (endDate > date) end = '24:00';
        const ev = { ...base, id: 'g-' + e.id + '@' + date, date, allDay: false, start, end };
        events.push(ev); (byDate[date] = byDate[date] || []).push(ev);
      }
    }
    for (const k of Object.keys(byDate)) {
      byDate[k].sort((a, b) => (a.allDay ? '00' : a.start || '99').localeCompare(b.allDay ? '00' : b.start || '99') || a.title.localeCompare(b.title));
    }
  }
  parse();
  return { all: events, on: (k) => byDate[k] || [], covers: (k) => k >= GOOGLE_CALENDAR_RANGE.first && k <= GOOGLE_CALENDAR_RANGE.last };
})();
