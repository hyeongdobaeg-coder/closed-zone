# 빅웨이브 라이더 원본 소스 (surf-src)

`surf/`는 빌드 결과물이에요. `surf/game.js`는 직접 고치지 말고 여기 `src/`를 고친 뒤 빌드하세요.

## 빌드
```
cd surf-src
npm install        # 처음 한 번 (esbuild)
npm run build      # src/ -> ../surf/ (game.js, index.html, sw.js, CREDITS.txt)
```
- 버전 표기는 `src/sw.js`(캐시 이름 `surf-vX.Y-__V__`)와 `src/index.html`의 버전 배지에서 올려 주세요. 해시는 자동으로 붙어요.
- 빌드 후 `surf/build.txt`를 `vX.Y <해시>`로 바꿔 주세요.
- 그림·모델 파일(`surf/assets`, `surf/icons`)과 about/contact 페이지는 `surf/`에 있는 것을 그대로 써요.

## 주요 파일
main.js(진입), game.js(게임 루프), waves.js/waveset.js/ocean.js(파도·바다), spots.js(스팟), obstacles.js(장애물·코인), tricks.js/rhythm.js(공중 기술), closeup.js(클로즈업 카메라), character.js(라이더), boards.js/boardshop.js(서핑보드), data.js(라이더·의상·가격), missions.js(미션), audio.js(소리), fx.js(효과)

## 규칙
- 3D 얼굴 클로즈업 금지(얼굴은 초상 이미지로만).
- 유료(현금) 결제 없음, 게임 코인만.
