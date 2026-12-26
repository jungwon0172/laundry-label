라벨해독소 만들기

1. 글이나 화면을 고친 뒤 저장소 폴더에서 `python3 build/build.py`를 실행하면 모든 HTML이 다시 만들어져요.
   HTML을 직접 고치면 다음에 만들 때 사라지니 아래 파일을 고치세요.
2. 고칠 곳
   build/content/symbols.txt   기호 36개의 뜻과 설명
   build/content/ks.txt        한국식 기호 59개
   build/content/guides1.txt, guides2.txt   읽을거리 20편
   build/content/pages.txt     소재, 비교, 문구 등 자료 페이지
   build/data.py               소재, 문구, 용어, 얼룩, 옷 종류
   build/icons.py              기호 그림
   build/static/               화면 모양(style.css)과 기능(site, app, tools, sw)
   build/base.json             기존 페이지의 제목(바꾸지 않기)
3. 라벨 사진 넣기: photos/<페이지주소>.jpg (예: photos/hand-wash.jpg, photos/hand-wash-2.jpg)를 넣고 다시 만들면 그 기호나 글 페이지에 나와요.
4. main에 올리면 Vercel이 자동으로 배포해요.
