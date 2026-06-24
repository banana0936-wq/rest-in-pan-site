# Rest In Pan website

이 폴더는 바로 열어서 볼 수 있는 4페이지 웹사이트입니다.

## 파일

- `index.html`: 첫 페이지
- `report.html`: 실패한 음식 신고 페이지
- `memorial.html`: 사진이 저장되는 Memorial Hall
- `egg.html`: 사진을 눌렀을 때 보이는 정보 페이지
- `assets/styles.css`: 화면 디자인
- `assets/app.js`: 사진 업로드, 저장, 페이지 이동 기능

## 컴퓨터에서 확인하는 법

1. `index.html` 파일을 더블클릭합니다.
2. 첫 페이지에서 `Report a Failed Dish`를 누릅니다.
3. 이름, 사진, 날짜, 사망 원인, 목격자 진술을 입력합니다.
4. `[ Submit to the Memorial Hall ]`을 누릅니다.
5. Memorial Hall로 이동하면 방금 올린 사진이 아래쪽에 추가됩니다.
6. 추가된 사진을 누르면 입력한 정보가 `egg.html` 형식으로 보입니다.

저장된 신고 내용은 현재 브라우저 안에 저장됩니다. 같은 브라우저에서는 새로고침해도 남아 있지만, 다른 컴퓨터나 다른 브라우저로 옮기면 같이 옮겨지지 않습니다.

## Sublime Text에서 여는 법

1. Sublime Text를 엽니다.
2. 위 메뉴에서 `File`을 누릅니다.
3. `Open Folder...`를 누릅니다.
4. `C:\Users\jenny\Documents\Codex\2026-06-24\d\outputs\rest-in-pan-site` 폴더를 선택합니다.
5. 왼쪽 목록에서 고치고 싶은 파일을 누릅니다.
6. 저장할 때는 키보드에서 `Ctrl + S`를 누릅니다.
7. 브라우저에서 열어둔 페이지를 새로고침하면 바뀐 내용이 보입니다.

처음에는 주로 이 파일만 보면 됩니다.

- 글자를 고치고 싶으면 `index.html`, `report.html`, `memorial.html`, `egg.html`
- 색, 크기, 간격을 고치고 싶으면 `assets/styles.css`
- 사진 저장이나 버튼 동작을 고치고 싶으면 `assets/app.js`

## GitHub Desktop에 넣는 법

1. GitHub Desktop을 엽니다.
2. 위 메뉴에서 `File`을 누릅니다.
3. `Add local repository...`를 누릅니다.
4. `Choose...`를 누르고 `C:\Users\jenny\Documents\Codex\2026-06-24\d\outputs\rest-in-pan-site` 폴더를 선택합니다.
5. `This directory does not appear to be a Git repository`라는 문구가 나오면 `create a repository`를 누릅니다.
6. Repository name은 `rest-in-pan-site`로 둡니다.
7. `Create repository`를 누릅니다.
8. 왼쪽 아래 Summary 칸에 `first website`라고 씁니다.
9. `Commit to main`을 누릅니다.
10. 위쪽의 `Publish repository`를 누르면 GitHub에 올라갑니다.

## 다른 컴퓨터에서도 열리는 URL 만들기

GitHub에 올린 뒤 GitHub Pages를 켜면 진짜 웹사이트 주소가 생깁니다.

1. GitHub Desktop에서 `Publish repository`를 누릅니다.
2. GitHub Desktop 위쪽의 `Repository`를 누릅니다.
3. `View on GitHub`를 누릅니다.
4. 웹브라우저에서 GitHub 페이지가 열리면 위쪽의 `Settings`를 누릅니다.
5. 왼쪽 메뉴에서 `Pages`를 누릅니다.
6. `Build and deployment` 아래에서 `Source`를 `Deploy from a branch`로 고릅니다.
7. `Branch`를 `main`, 폴더를 `/ (root)`로 고릅니다.
8. `Save`를 누릅니다.
9. 잠시 기다리면 `Your site is live at ...`라는 주소가 생깁니다.

주소 모양은 보통 이렇게 됩니다.

`https://내깃허브아이디.github.io/rest-in-pan-site/`
