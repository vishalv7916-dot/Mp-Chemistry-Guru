const questions=[
{year:"2025",chapter:"विलयन",q:"दो या दो से अधिक घटकों का समांगी मिश्रण क्या कहलाता है?",opts:["निलंबन","विलयन","कोलॉइड","यौगिक"],a:1,why:"समांगी मिश्रण को विलयन कहते हैं।"},
{year:"2025",chapter:"रासायनिक बलगतिकी",q:"यदि वेग नियम k[A]¹ᐟ²[B]³ᐟ² है, तो अभिक्रिया की कुल कोटि क्या होगी?",opts:["1","2","3","4"],a:1,why:"कुल कोटि घातों का योग है: 1/2 + 3/2 = 2।"},
{year:"2025",chapter:"d एवं f-ब्लॉक",q:"निम्न में से संक्रमण तत्व कौन-सा है?",opts:["सोडियम","कैल्शियम","टाइटेनियम","आर्गन"],a:2,why:"टाइटेनियम एक d-ब्लॉक संक्रमण तत्व है।"},
{year:"2025",chapter:"ऐल्डिहाइड एवं कीटोन",q:"बेंजैल्डिहाइड का सूत्र क्या है?",opts:["C₆H₅CHO","C₆H₆","CH₃CHO","C₆H₅OH"],a:0,why:"बेंजैल्डिहाइड का सूत्र C₆H₅CHO है।"},
{year:"2026 द्वितीय परीक्षा Set C",chapter:"विलयन",q:"अत्यंत कम सांद्रता को सामान्यतः किस इकाई में व्यक्त करते हैं?",opts:["ppm","mol/L","ग्राम","लीटर"],a:0,why:"अल्प मात्रा की सांद्रता ppm (parts per million) में व्यक्त की जाती है।"},
{year:"2026 द्वितीय परीक्षा Set C",chapter:"वैद्युत रसायन",q:"विद्युत अपघटन के मात्रात्मक नियम किस वैज्ञानिक ने दिए?",opts:["रदरफोर्ड","फैराडे","बोर","मेंडलीफ"],a:1,why:"विद्युत अपघटन के नियम माइकल फैराडे ने दिए।"},
{year:"2026 द्वितीय परीक्षा Set C",chapter:"रासायनिक बलगतिकी",q:"कई प्राथमिक चरणों वाली अभिक्रिया को क्या कहते हैं?",opts:["एकल अभिक्रिया","जटिल अभिक्रिया","शून्य कोटि","उत्क्रमणीय"],a:1,why:"कई elementary steps वाली अभिक्रिया जटिल अभिक्रिया कहलाती है।"}
];
let i=0,done=0,right=0,locked=false;
function render(){locked=false;const x=questions[i];document.getElementById('next').hidden=true;document.getElementById('quiz').innerHTML=`<div class="q"><small>${x.year} • ${x.chapter}</small><h3>प्रश्न ${i+1}/${questions.length}: ${x.q}</h3><div id="opts">${x.opts.map((o,n)=>`<button class="opt" onclick="answer(${n})">${String.fromCharCode(65+n)}. ${o}</button>`).join('')}</div><p id="feedback"></p></div>`}
function answer(n){if(locked)return;locked=true;done++;const x=questions[i];if(n===x.a)right++;document.querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;if(k===x.a)b.classList.add('correct');else if(k===n)b.classList.add('wrong')});document.getElementById('feedback').textContent=(n===x.a?'सही जवाब! ':'सही उत्तर: '+x.opts[x.a]+'. ')+x.why;document.getElementById('done').textContent=done;document.getElementById('score').textContent=Math.round(right/done*100)+'%';document.getElementById('next').hidden=false}
document.getElementById('next').onclick=()=>{i=(i+1)%questions.length;render()};render();
