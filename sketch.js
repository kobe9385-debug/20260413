let nodes = [];
let vinePoints = [];

function setup() {
  let canvas = createCanvas(windowWidth * 0.4, windowHeight);
  canvas.parent('canvas-container');

  // 定義作業資料（可根據實際週次增加）
  let projects = [
    { week: 1, title: "地底的開端：環境架設", url: "week1/index.html", desc: "學習了 p5.js 的基本畫布與開發環境設定。" },
    { week: 2, title: "萌芽：基礎形狀繪製", url: "week2/index.html", desc: "運用 rect, ellipse 與色彩指令建立基本視覺。" },
    { week: 3, title: "向上生長：變數與規律", url: "week3/index.html", desc: "利用變數與基礎運算讓圖形產生位移與大小變化。" }
  ];

  // 根據週次計算位置，從底部往上長
  for (let i = 0; i < projects.length; i++) {
    let y = map(i, 0, projects.length - 1, height - 100, 150);
    // 使用與藤蔓相同的公式計算 x，確保節點落在藤蔓上
    let x = width / 2 + sin(y * 0.01) * 30;
    nodes.push(new ProjectNode(x, y, projects[i]));
  }
  
  // 預先計算藤蔓的頂點
  for (let y = height; y > 50; y -= 10) {
    let x = width / 2 + sin(y * 0.01) * 30;
    vinePoints.push({x: x, y: y});
  }
}

function draw() {
  background(30, 20, 10); // 深褐色地底感
  
  // 1. 繪製藤蔓 (使用 vertex)
  noFill();
  stroke(76, 175, 80, 150);
  strokeWeight(4);
  beginShape();
  for (let p of vinePoints) {
    // 移除 xOff，使藤蔓固定不再搖擺
    curveVertex(p.x, p.y);
  }
  endShape();

  // 2. 顯示節點 (Class 物件)
  for (let node of nodes) {
    node.update();
    node.display();
  }
}

class ProjectNode {
  constructor(x, y, data) {
    this.x = x;
    this.y = y;
    this.data = data;
    this.size = 20;
    this.isHovered = false;
  }

  update() {
    let d = dist(mouseX, mouseY, this.x, this.y);
    this.isHovered = d < this.size;
  }

  display() {
    push();
    translate(this.x, this.y);
    
    // 繪製種子/葉子形狀 (使用 vertex)
    fill(this.isHovered ? '#ffeb3b' : '#a8e6cf');
    noStroke();
    beginShape();
    for (let a = 0; a < TWO_PI; a += 0.1) {
        let r = this.size + (this.isHovered ? 5 : 0);
        let x = r * cos(a);
        let y = r * sin(a) * (a > PI ? 0.5 : 1); // 畫出類似種子的半扁圓
        vertex(x, y);
    }
    endShape(CLOSE);
    
    // 文字標籤
    textAlign(CENTER);
    fill(255);
    textSize(12);
    text("Week " + this.data.week, 0, 40);
    pop();
  }

  clicked() {
    if (this.isHovered) {
      document.getElementById('hw-frame').src = this.data.url;
      document.getElementById('project-title').innerText = this.data.title;
      document.getElementById('project-desc').innerText = this.data.desc;
    }
  }
}

function mousePressed() {
  for (let node of nodes) {
    node.clicked();
  }
}