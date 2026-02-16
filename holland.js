document.addEventListener("DOMContentLoaded", function(){

const section = document.querySelector(".holland-test");
if(!section) return;

const questions = [
{ text:"Tôi thích làm việc với hệ thống và công cụ cụ thể.", type:"R"},
{ text:"Tôi cảm thấy thoải mái khi xử lý lỗi kỹ thuật.", type:"R"},
{ text:"Tôi thích phân tích nguyên nhân vấn đề.", type:"I"},
{ text:"Tôi tò mò cách hệ thống hoạt động.", type:"I"},
{ text:"Tôi quan tâm đến màu sắc và bố cục.", type:"A"},
{ text:"Tôi thích sáng tạo ý tưởng mới.", type:"A"},
{ text:"Tôi thích hỗ trợ người khác.", type:"S"},
{ text:"Tôi quan tâm trải nghiệm người dùng.", type:"S"},
{ text:"Tôi thích dẫn dắt nhóm.", type:"E"},
{ text:"Tôi tự tin đưa ra quyết định.", type:"E"},
{ text:"Tôi thích làm việc theo quy trình rõ ràng.", type:"C"},
{ text:"Tôi chú ý đến chi tiết nhỏ.", type:"C"}
];

let current = 0;
let answers = Array(questions.length).fill(null);

const quiz = section.querySelector(".ht-quiz");
const progress = section.querySelector(".ht-progress");
const resultDiv = section.querySelector(".ht-result");
const nextBtn = section.querySelector(".ht-next");
const prevBtn = section.querySelector(".ht-prev");

function loadQuestion(){
  const q = questions[current];

  quiz.innerHTML = `
    <div class="ht-question-card">
      <h3>Câu ${current+1}/12</h3>
      <p>${q.text}</p>
      ${[4,3,2,1].map(val=>`
        <div class="ht-option" data-value="${val}">
          ${val===4?"Rất đúng":val===3?"Khá đúng":val===2?"Hơi đúng":"Không đúng"}
        </div>
      `).join("")}
    </div>
  `;

  progress.style.width = (current/questions.length)*100 + "%";

  quiz.querySelectorAll(".ht-option").forEach(option=>{
    option.addEventListener("click",()=>{
      quiz.querySelectorAll(".ht-option").forEach(o=>o.classList.remove("active"));
      option.classList.add("active");
      answers[current] = parseInt(option.dataset.value);
    });
  });
}

nextBtn.addEventListener("click",()=>{
  if(answers[current] === null){
    alert("Vui lòng chọn đáp án trước khi tiếp tục.");
    return;
  }

  if(current < questions.length-1){
    current++;
    loadQuestion();
  }else{
    showResult();
  }
});

prevBtn.addEventListener("click",()=>{
  if(current > 0){
    current--;
    loadQuestion();
  }
});

function showResult(){
  let scores = {R:0,I:0,A:0,S:0,E:0,C:0};

  answers.forEach((val,index)=>{
    scores[questions[index].type] += val;
  });

  const allMinimum = answers.every(val => val === 1);

  let html="";

  if(allMinimum){
    html = `
      <h3>🤔 Kết quả chưa rõ ràng</h3>
      <p>Bạn đã chọn "Không đúng" cho tất cả các câu hỏi.</p>
      <p>Có thể bạn chưa thật sự nghiêm túc làm bài test này.</p>
    `;
  }
  else if(scores.A + scores.S > scores.C + scores.I && scores.A > 5){
    html=`
    <h4>Ngành Nghề Phù Hợp Với Bạn Là:</h4>
    <h3>🎨 UX/UI Designer</h3>
    <p>- Bạn thiên về sáng tạo và trải nghiệm người dùng.</p>
    <p>- Phù hợp với vai trò thiết kế UI và UX cho phần mềm và các trang web.</p>`;
  }
  else if(scores.E > scores.A && scores.C > 5){
    html=`
    <h4>Ngành Nghề Phù Hợp Với Bạn Là:</h4>
    <h3>📊 Test Manager</h3>
    <p>- Bạn có khả năng tổ chức, điều phối và quản lý quy trình kiểm thử.</p>
    <p>- Phù hợp với vai trò lập kế hoạch test, phân bổ nguồn lực và đảm bảo chất lượng sản phẩm phần mềm.</p>`;
  }
  else{
    html=`
    <h4>Ngành Nghề Phù Hợp Với Bạn Là:</h4>
    <h3>🔍 Tester</h3>
    <p>- Bạn có xu hướng chú ý đến chi tiết, thích tìm lỗi và đảm bảo hệ thống hoạt động chính xác.</p>
    <p>- Phù hợp với công việc kiểm thử phần mềm, viết test case, test manual hoặc automation.</p>
`;
  }

  progress.style.width="100%";
  quiz.innerHTML="";
  nextBtn.style.display="none";
  prevBtn.style.display="none";

  resultDiv.style.display="block";
  resultDiv.innerHTML = html + `
    <button class="ht-restart">Làm lại</button>
  `;

  document.querySelector(".ht-restart").addEventListener("click", restartTest);
}

function restartTest(){
  current = 0;
  answers = Array(questions.length).fill(null);

  resultDiv.style.display="none";
  nextBtn.style.display="inline-block";
  prevBtn.style.display="inline-block";

  loadQuestion();
}

loadQuestion();

});



const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdownContent = document.querySelector(".dropdown-content");

dropdownBtn.addEventListener("click", () => {
  dropdownContent.style.display =
    dropdownContent.style.display === "flex" ? "none" : "flex";
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown")) {
    dropdownContent.style.display = "none";
  }
});

const scrollTopBtn = document.getElementById("scrollTopBtn");


window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});


scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});