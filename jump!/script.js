function showPage(page){

    let content=document.getElementById("content");


    if(page=="home"){

        content.innerHTML=`
        <h1>Animation Jump Simulator-SGHS 1121 최은유</h1>

        <p>
        이차함수의 최대최소단원의 실생활 활용-점프모션<br>
        애니메이션에서 점프를 표현할 때 쓰는 변수들의 의미와<br>
        실제 중력을 기반으로 구현한 점프가 쓰는 변수들의 의미차이를<br>
        직접확인해 볼 수 있고, 각 표현법의 목적을 알 수 있다
        </p>

        
        `;

    }



    if(page=="motivation"){

        content.innerHTML=`
        <h1>📖 제작동기</h1>

        <p>
        공통수학 1의 이차함수의 최대최소 단원이 실생활에 어떻게 적용되는지 고민하다가<br>
        우연히 본 애니메이션식 점프모션에서 이차함수의 모양을 찾아볼 수 있었습니다.
        </p>

        <p>
        또한 통합과학 A시간에 배운 자유낙하운동에서 수평방향으로도 이동하는 경우의 모습도<br>
        이차함수의 형태여서 현실과 애니메이션의 점프를 시각적으로 비교해보고 싶었습니다.<br>
        파워포인트나 보고서보다는 시각적으로 눈에 띄게 비교할 수 있는 웹사이트를 제작해보았습니다.
        </p>
        `;

    }



    if(page=="quadratic"){

        content.innerHTML=`
        <h1>📈 최대·최소</h1>

        <p>
        이차함수: 최고차항의 차수가 2인 함수, 보통 y = ax² + bx + c로 표현합니다.<br>
        이차함수의 최대,최소: x=-b/2a에서 a&lt;0이면 최댓값을, a&gt;0이면 최솟값을 가집니다.<br>
        실제 구현에서는 시작~착지까지 x값이 한정되므로 이에 따른 최대최소 계산이 필요합니다.
        </p>
        `;

    }



    // ⭐ 현실 vs 애니메이션 비교 페이지

if(page=="compare"){

    content.innerHTML=`

    <h1>🎬 현실 중력 vs 애니메이션 </h1>


    <p>
    실제 물리 운동과 애니메이션 점프는 모두 포물선 형태를 보이지만,
    만들어지는 원리는 다릅니다.
    </p>


    <hr>


    <h2>수학식 비교</h2>


    <table border="1" cellpadding="10">

    <tr>
        <th></th>
        <th>애니메이션 점프</th>
        <th>현실 중력 기반 점프</th>
    </tr>


    <tr>
        <td>식</td>
        <td>
        y = a(x-p)²+q
        </td>

        <td>
        y = v₀t - 1/2gt²
        </td>
    </tr>


    <tr>
        <td>기준 변수</td>
        <td>
        x (위치)
        </td>

        <td>
        t (시간)
        </td>
    </tr>


    <tr>
        <td>주요 변수</td>
        <td>
        a, p, q
        </td>

        <td>
        v₀, g
        </td>
    </tr>


    <tr>
        <td>의미</td>

        <td>
        원하는 움직임을 표현하기 위한 함수
        </td>

        <td>
        중력에 의해 결정되는 실제 운동
        </td>

    </tr>


    </table>


    <br><br>


    <hr>


    <h2>최대 높이 비교</h2>


    <p>

    애니메이션

    <br>

    표준형 y = a(x-p)²+q 에서
    최고점의 높이는 q입니다.

    </p>


    <p>

    현실 중력

    <br>

    초기 속도와 중력에 의해 H = v₀² / 2g로 결정됩니다.

    </p>



    <hr>


    <h2>체공 시간 비교</h2>


    <p>

    애니메이션

    <br>

    시작점과 착지점의 x 범위 설정에 따라 결정됩니다.

    </p>


    <p>

    현실 중력

    <br>

    같은 높이에서 출발하고 착지한다고 가정하면
    T = 2v₀ / g
    입니다.

    </p>



       <hr>


    `;


    

}



    if(page=="simulator"){

        content.innerHTML=`

        <h1>🎮 Jump Simulator</h1>


        <p>
        점프 운동을 중력이 작용하는 현실세계와 애니메이션식 구현으로 나누어서 살펴봅시다.
        </p>


        <button onclick="showPage('animation')">
        ⭐ Animation Jump
        </button>


        <br><br>


        <button onclick="showPage('physics')">
        🌍 Real Physics Jump
        </button>


        `;

    }



    // ⭐ 애니메이션 점프 시뮬레이터

if(page=="animation"){
    

    content.innerHTML=`

    <h1>⭐ Animation Jump</h1>

    <p>
    이차함수 표준형 y = a(x-p)²+q 를 이용한 애니메이션 점프입니다.
    </p>


    <canvas id="animationCanvas" width="600" height="300"
    style="border:1px solid black;">
    </canvas>


    <br><br>


    <label>
    a 값:
    <input type="range" id="aValue" min="-0.1" max="-0.01" step="0.01" value="-0.05">
    <span id="aText">-0.05</span>
    </label>


    <br>


    <label>
    p 값:
    <input type="range" id="pValue" min="0" max="100" step="1" value="50">
    <span id="pText">50</span>
    </label>


    <br>


    <label>
    q 값:
    <input type="range" id="qValue" min="50" max="200" step="1" value="150">
    <span id="qText">150</span>
    </label>


    <br><br>


    <button id="startButton">
▶ 점프 시작
</button>


<hr>


<h2> 애니메이션 점프에서 변수의 역할</h2>


<p>
애니메이션 속 점프 모션은 이차함수의 표준형
<br>
<b>y = a(x-p)2+q</b>
<br>
를 이용하여 표현할 수 있습니다.
</p>


<p>
(a) 값</b>은 포물선의 형태와 굴곡 정도를 결정하는 변수입니다.
<br>
(a)의 절댓값이 커질수록 포물선은 좁아지고,
짧은 거리 안에서 빠르게 상승하고 하강하는 형태가 됩니다.
반대로 절댓값이 작아지면 넓고 완만한 궤적을 나타냅니다.
<br>
따라서 애니메이션에서는 점프 동작이 얼마나 급격하고
역동적으로 보이는지를 조절하는 역할을 합니다.
</p>


<p>
(p) 값</b>은 점프의 좌우 위치를 결정하는 변수입니다.
<br>
(p)는 이차함수의 꼭짓점의 x좌표를 의미하므로,
값을 변화시키면 최고점이 나타나는 위치가 이동합니다.
이를 통해 캐릭터가 점프하는 공간적 위치를 조절할 수 있습니다.
</p>


<p>
(q) 값</b>은 점프의 최대 높이를 결정하는 변수입니다.
<br>
(q)는 꼭짓점의 y좌표로, 값이 증가할수록 전체 점프 궤적이 위로 이동하여
더 높은 점프를 표현할 수 있습니다.
</p>


<p>
따라서 애니메이션 점프에서는 실제 중력을 직접 계산하기보다,
제작자가 원하는 움직임을 표현하기 위해
(a), (p), (q)라는 함수의 계수를 조절하여 다양한 점프 모션을 구현합니다.
</p>


`;


    let canvas=document.getElementById("animationCanvas");
    let ctx=canvas.getContext("2d");


    let aSlider=document.getElementById("aValue");
    let pSlider=document.getElementById("pValue");
    let qSlider=document.getElementById("qValue");


    let aText=document.getElementById("aText");
    let pText=document.getElementById("pText");
    let qText=document.getElementById("qText");



    function draw(){

        ctx.clearRect(0,0,canvas.width,canvas.height);


        let a=parseFloat(aSlider.value);
        let p=parseFloat(pSlider.value);
        let q=parseFloat(qSlider.value);



        // 포물선 그리기

        ctx.beginPath();

        for(let x=0;x<100;x++){

            let y=a*(x-p)*(x-p)+q;


            let canvasX=x*5;
            let canvasY=250-y;


            if(x==0){
                ctx.moveTo(canvasX,canvasY);
            }
            else{
                ctx.lineTo(canvasX,canvasY);
            }

        }

        ctx.stroke();



        // 현재 위치 원

        let ballX=50;

        let ballY=a*(ballX-p)*(ballX-p)+q;


        ctx.beginPath();

        ctx.arc(
            ballX*5,
            250-ballY,
            10,
            0,
            Math.PI*2
        );

        ctx.fill();

    }



    aSlider.oninput=function(){

        aText.innerHTML=this.value;
        draw();

    }


    pSlider.oninput=function(){

        pText.innerHTML=this.value;
        draw();

    }


    qSlider.oninput=function(){

        qText.innerHTML=this.value;
        draw();

    }
    

// ⭐ 점프 애니메이션

let animationX = 0;
let time = 0;
let horizontalSpeed = 40;
let animationRunning = false;
let startButton = document.getElementById("startButton");

if(startButton){

    startButton.onclick=function(){

        animationX = 0;
        time = 0;
        animationRunning = true;

        moveBall();

    }

}






function moveBall(){

    if(animationRunning==false){
        return;
    }


    let a=parseFloat(aSlider.value);
    let p=parseFloat(pSlider.value);
    let q=parseFloat(qSlider.value);


    // 화면 다시 그리기

    ctx.clearRect(0,0,canvas.width,canvas.height);


    // 포물선

    ctx.beginPath();

    for(let x=0;x<100;x++){

        let y=a*(x-p)*(x-p)+q;

        let canvasX=x*5;
        let canvasY=250-y;


        if(x==0){
            ctx.moveTo(canvasX,canvasY);
        }
        else{
            ctx.lineTo(canvasX,canvasY);
        }

    }

    ctx.stroke();



    // 움직이는 원

    let ballY=a*(animationX-p)*(animationX-p)+q;


    ctx.beginPath();

    ctx.arc(
        animationX*5,
        250-ballY,
        10,
        0,
        Math.PI*2
    );


    ctx.fill();



    time += 0.05;

animationX = horizontalSpeed * time;



    // 끝까지 가면 다시 시작

    if(animationX>100){

        animationRunning=false;
        return;

    }


    requestAnimationFrame(moveBall);

}
    if(canvas){
    draw();
}

}



    if(page=="physics"){

        content.innerHTML=`

        <h1>🌍 Real Physics Jump</h1>


        <p>
        실제 점프 운동은 중력에 의해 결정됩니다.
        </p>


        <p>
        y = v₀t - 1/2gt²
        </p>


        <p>
        v₀ : 초기 속도<br>
        g : 중력가속도<br>
        t : 시간
        </p>


        <p>
        중력과 초기 속도의 변화가 실제 점프 궤적에 미치는 영향을 분석합니다.
        </p>

        `;

    }



    // ⭐ 실제 중력 점프 시뮬레이터

if(page=="physics"){

    content.innerHTML=`

    <h1>🌍 Real Physics Jump (Earth) </h1>

    <p>
    지구 중력에 의한 실제 점프 운동을 시뮬레이션합니다.
    </p>
    <p>
<b>수직 방향 운동 방정식</b><br><br>

y = v₀t - 1/2gt²

</p>

<p>
v₀ : 초기 속도<br>
g : 중력가속도<br>
t : 시간
</p>


    <canvas id="physicsCanvas" width="600" height="300"
    style="border:1px solid black;">
    </canvas>


    <br><br>


    <label>
    초기 속도 v₀ :
    <input type="range" id="vValue" min="5" max="30" step="1" value="15">
    <span id="vText">15</span>
    </label>


    <br>


    <label>
    중력 g :
    <input type="range" id="gValue" min="1" max="20" step="0.5" value="9.8">
    <span id="gText">9.8</span>
    </label>


    <br><br>


    <button id="physicsStart">
    ▶ 점프 시작
    </button>
<hr>

<h2> 초기속도의 역할</h2>

<p>
실제 점프 운동은 중력에 의해 결정되며,
지구의 중력가속도를 일정하게 유지하면
초기속도에 따라 점프 궤적이 변화합니다.
</p>


<p>
실제 운동은 다음 식으로 표현할 수 있습니다.
<br><br>


y = v₀t - 1/2gt²


</p>


<p>
여기서 v₀(초기속도)는 물체가 처음 위로 움직이기 시작하는 속도를 의미합니다.
<br>
초기속도가 클수록 더 빠르게 상승하며,
더 높은 최대 높이와 긴 체공시간을 가지게 됩니다.
반대로 초기속도가 작으면 낮은 점프 궤적을 나타냅니다.
</p>


<p>
따라서 이 시뮬레이션에서는 지구의 중력가속도
g=9.8m/s²를 고정하고,
초기속도 변화가 점프 운동에 미치는 영향을 확인합니다.
</p>
    `;



    let canvas=document.getElementById("physicsCanvas");
    let ctx=canvas.getContext("2d");


    let vSlider=document.getElementById("vValue");
    let gSlider=document.getElementById("gValue");


    let vText=document.getElementById("vText");
    let gText=document.getElementById("gText");



    let time=0;
    let physicsRunning=false;



    vSlider.oninput=function(){

        vText.innerHTML=this.value;

        drawPhysics();

    }



    gSlider.oninput=function(){

        gText.innerHTML=this.value;

        drawPhysics();

    }



    function drawPhysics(){


        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        let v0=parseFloat(vSlider.value);
        let g=parseFloat(gSlider.value);



        ctx.beginPath();


        for(let t=0;t<5;t+=0.05){


            let y=v0*t-0.5*g*t*t;


            let x=t*80;


            let canvasY=250-y*5;


            if(t==0){

                ctx.moveTo(x,canvasY);

            }
            else{

                ctx.lineTo(x,canvasY);

            }

        }


        ctx.stroke();



        // 현재 공 위치

        let y=v0*time-0.5*g*time*time;


        ctx.beginPath();

        ctx.arc(
            time*80,
            250-y*5,
            10,
            0,
            Math.PI*2
        );


        ctx.fill();


    }



    function physicsMove(){


        if(physicsRunning==false){

            return;

        }


        drawPhysics();


        time+=0.05;



        let v0=parseFloat(vSlider.value);
        let g=parseFloat(gSlider.value);



        let y=v0*time-0.5*g*time*time;



        if(y<0){

            physicsRunning=false;
            return;

        }



        requestAnimationFrame(physicsMove);

    }



    document.getElementById("physicsStart").onclick=function(){

        time=0;
        physicsRunning=true;

        physicsMove();

    }



    drawPhysics();


}
// ⭐ Planet Simulator

if(page=="planet"){

    content.innerHTML=`

    <h1>🌍 Planet Simulator</h1>


    <p>
    같은 초기속도에서 행성별 중력가속도 차이가
    점프 운동에 미치는 영향을 비교합니다.
    </p>
<p>
행성마다 질량과 반지름이 다르기 때문에 중력가속도도 다르게 나타납니다.
<br>
중력가속도가 클수록 물체는 더 빠르게 떨어지며,
같은 초기속도로 점프하더라도 최대 높이는 낮아지고 체공시간은 짧아집니다.
</p>
<h2>중력가속도와 점프 변화의 관계</h2>


<p>
실제 점프 운동은 다음과 같은 식으로 표현할 수 있습니다.


<b>
y = v₀t - 1/2gt²
</b>

</p>



<p>
최고점에서는 순간적으로 상승 속도가 0이 되므로,


<b>
v = v₀ - gt = 0
</b>

<br>

따라서 최고점에 도달하는 시간은



<b>
t = v₀ / g
</b>

</p>



<p>
이를 운동 방정식에 대입하면
최대 높이는 다음과 같이 나타낼 수 있습니다.
<br>

<b>
H = v₀² / 2g
</b>

</p>



<p>
초기속도 v₀가 일정할 때,


<b>
g ↑ → H ↓
</b>

<br>

즉 중력가속도가 클수록
점프할 수 있는 최대 높이는 낮아집니다.
</p>



<p>
또한 지면으로 돌아오는 전체 시간은



<b>
T = 2v₀ / g
</b>



이므로,



<b>
g ↑ → T ↓
</b>

<br>

중력이 강한 행성에서는 체공시간도 짧아집니다.
</p>


<p>
<b>중력가속도 비교</b><br><br>

목성(24.79 m/s²) ＞ 해왕성(11.15 m/s²)
＞ 토성(10.44 m/s²) ＞ 지구(9.8 m/s²)
＞ 금성(8.87 m/s²) ＞ 천왕성(8.69 m/s²)
＞ 수성(3.7 m/s²) ≈ 화성(3.71 m/s²)

</p>

    <p>
    실제 운동 방정식:
    <br><br>

    <b>
    y = v₀t - 1/2gt²
    </b>

    </p>


    <p>
    초기속도 v₀는 일정하게 유지하고,
    행성별 중력가속도 g만 변화시킵니다.
    </p>


    <button onclick="changePlanet('Mercury')">
    수성
    </button>

    <button onclick="changePlanet('Venus')">
    금성
    </button>

    <button onclick="changePlanet('Earth')">
    지구
    </button>

    <button onclick="changePlanet('Mars')">
    화성
    </button>

    <button onclick="changePlanet('Jupiter')">
    목성
    </button>

    <button onclick="changePlanet('Saturn')">
    토성
    </button>

    <button onclick="changePlanet('Uranus')">
    천왕성
    </button>

    <button onclick="changePlanet('Neptune')">
    해왕성
    </button>


    <br><br>


    <h3 id="planetName">
    현재 행성: 지구
    </h3>


    <p id="gravityText">
    중력가속도: 9.8 m/s²
    </p>



    <canvas id="planetCanvas"
    width="600"
    height="300"
    style="border:1px solid black;">
    </canvas>


    <br>


    <p id="resultText">

    </p>


    `;



    let canvas=document.getElementById("planetCanvas");
    let ctx=canvas.getContext("2d");



    let planets={

        Mercury:3.7,
        Venus:8.87,
        Earth:9.8,
        Mars:3.71,
        Jupiter:24.79,
        Saturn:10.44,
        Uranus:8.69,
        Neptune:11.15

    };



    let currentG=9.8;



    let v0=15;



    function drawPlanet(){


        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );



        ctx.beginPath();



        for(let t=0;t<5;t+=0.05){


            let y=v0*t-0.5*currentG*t*t;


            let x=t*80;


            let canvasY=250-y*5;



            if(t==0){

                ctx.moveTo(
                    x,
                    canvasY
                );

            }
            else{

                ctx.lineTo(
                    x,
                    canvasY
                );

            }

        }


        ctx.stroke();



        // 결과 계산


        let maxHeight=
        (v0*v0)/(2*currentG);



        let time=
        (2*v0)/currentG;



        document.getElementById("resultText").innerHTML=

        `
        최대 높이: ${maxHeight.toFixed(2)} m
        <br>
        체공 시간: ${time.toFixed(2)} s
        `;


    }




    window.changePlanet=function(name){


        currentG=planets[name];


        document.getElementById("planetName").innerHTML=
        "현재 행성: "+name;


        document.getElementById("gravityText").innerHTML=
        "중력가속도: "+currentG+" m/s²";


        drawPlanet();


    }



    drawPlanet();


}


    if(page=="result"){

        content.innerHTML=`

        <h1>📄 탐구결과</h1>

    


<p>
이번 탐구에서는 이차함수가 애니메이션 점프와 실제 점프 운동을
표현하는 방식의 차이를 비교하였다.
</p>


<p>
애니메이션 점프에서는
이차함수의 계수인 a, p, q를 조절하여
제작자가 원하는 움직임을 설계할 수 있었다.
즉, 이차함수는 실제 자연현상을 그대로 나타내는 것뿐만 아니라
표현과 설계를 위한 도구로 활용될 수 있음을 확인하였다.
</p>


<p>
반면 실제 점프 운동에서는
중력가속도와 초기속도라는 물리적 조건에 의해 궤적이 결정되었다.
특히 최대 높이는 초기속도와 중력가속도의 관계에 따라 변화하며,
중력가속도가 커질수록 점프 높이와 체공시간이 감소한다는 것을
수식과 시뮬레이션을 통해 확인하였다.
</p>


<p>
따라서 같은 포물선 형태를 가진 움직임이라도,
애니메이션에서는 연출 목적에 따른 수학적 모델이 사용되고,
실제 운동에서는 자연 법칙에 따른 물리적 모델이 사용된다는 차이를
알 수 있었다.
</p>


<p>
이번 탐구를 통해 이차함수의 최대·최소 개념이 단순한 그래프 분석을 넘어
기술 속 움직임과 자연 현상을 설명하는 데 활용될 수 있음을 확인하였다.
</p>
       

        `;

    }

}