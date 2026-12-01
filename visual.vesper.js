
scene 1600x900 fps 30 duration 120
background #080d19
view x -1.6..1.6 y -0.9..0.9

script {
  return (function () {
    var W=hs.width||1600,H=hs.height||900;
    var out=[];
    var C=function(h){return String.fromCharCode(35)+h;};
    var PX=function(x){return (x+1.6)/3.2*W;};
    var PY=function(y){return (.9-y)/1.8*H;};
    var clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};
    var fract=function(v){return v-Math.floor(v);};
    var mix=function(a,b,t){return a+(b-a)*t;};
    var smooth=function(t){t=clamp(t,0,1);return t*t*(3-2*t);};

    var BG=C("080d19"),P=C("111c2e"),P2=C("17253a");
    var EDGE=C("30435e"),DIM=C("202e44");
    var WHITE=C("edf4ff"),TEXT=C("c6d3e8"),MUTED=C("8194b3");
    var BLUE=C("70d4ff"),GOLD=C("ffd477"),PUR=C("c39aff");
    var GREEN=C("78e6aa"),RED=C("ff777f"),ORANGE=C("ffad70");

    var time=hs.t||0;
    var dt=.033;
    var tau=time;
    var beat=2.3*tau;
    var phase=fract(tau/24);
    var chapter=Math.floor(tau/24)%5;
    var pulse=.5+.5*Math.sin(beat);
    var out=[];

    function rect(x0,y0,x1,y1,color){
      var xa=PX(x0),xb=PX(x1),ya=PY(y0),yb=PY(y1);
      out.push(hs.rect(Math.min(xa,xb),Math.min(ya,yb),
        Math.abs(xb-xa),Math.abs(yb-ya),{fill:color}));
    }
    function line(x0,y0,x1,y1,color,w){
      out.push(hs.line(PX(x0),PY(y0),PX(x1),PY(y1),
        {stroke:color,width:w||2}));
    }
    function dot(x,y,r,color){
      out.push(hs.circle(PX(x),PY(y),r/3.2*W,{fill:color}));
    }
    function ring(x,y,r,color,w){
      var last=null;
      for(var i=0;i<=48;i++){
        var a=i*Math.PI/24;
        var p=[x+r*Math.cos(a),y+r*Math.sin(a)];
        if(last)line(last[0],last[1],p[0],p[1],color,w||2);
        last=p;
      }
    }
    function text(x,y,s,color,size){
      out.push(hs.text(String(s),PX(x),PY(y),
        {fill:color||TEXT,size:size||13}));
    }
    function panel(x0,y0,x1,y1,title,subtitle,accent){
      rect(x0,y0,x1,y1,P);
      line(x0,y0,x1,y0,accent,2);
      line(x0,y1,x1,y1,EDGE,1);
      line(x0,y0,x0,y1,EDGE,1);
      line(x1,y0,x1,y1,EDGE,1);
      text(x0+.07,y0-.055,title,WHITE,15);
      text(x0+.07,y0-.125,subtitle,MUTED,10);
    }
    function particle(x0,y0,x1,y1,speed,offset,color,size){
      var u=fract(tau*speed+offset);
      var x=mix(x0,x1,u),y=mix(y0,y1,u);
      dot(x,y,size||.014,color);
      dot(x,y,(size||.014)*2.1,C("ffffff"));
    }
    function meter(x,y,w,v,color){
      rect(x,y-.018,x+w,y+.018,DIM);
      rect(x,y-.018,x+w*clamp(v,0,1),y+.018,color);
      dot(x+w*clamp(v,0,1),y,.014,WHITE);
    }
    function block(x,y,n,color,caption,progress){
      var w=n*.045;
      rect(x,y-.035,x+w,y+.035,DIM);
      rect(x,y-.035,x+w*clamp(progress,0,1),y+.035,color);
      for(var i=0;i<n;i++){
        var xx=x+(i+.5)*.045;
        if(xx<x+w*progress)dot(xx,y,.009,WHITE);
      }
      text(x+w+.025,y-.01,caption,TEXT,10);
    }

    // Header and global clock.
    text(-1.50,.835,"VESPER / MATHEMATICAL DYNAMICS LAB",GOLD,20);
    text(-1.50,.765,"31 → 37 → 41   ·   SID / PED / Γ / Q",MUTED,12);
    text(.94,.82,"t = "+time.toFixed(1),WHITE,13);
    line(-1.5,.72,1.5,.72,EDGE,1);

    // State progression.
    var names=["31 BASELINE","37 DETOUR","41 EXTENSION"];
    var active=chapter===0?0:(chapter===1||chapter===2?1:2);
    var xs=[-.98,0,.98];
    for(var a=0;a<3;a++){
      var col=a===active?GOLD:EDGE;
      dot(xs[a],.665,.025,col);
      text(xs[a]-.20,.61,names[a],a===active?WHITE:MUTED,11);
      if(a<2)line(xs[a]+.08,.665,xs[a+1]-.08,.665,EDGE,2);
    }

    // PANEL A: mass as moving capacity.
    panel(-1.50,.54,-.02,-.05,"A / PED CAPACITY FLOW",
      "Automorphism-weighted mass · animated transfer",BLUE);

    var mass31=30,mass37=36,mass41=40;
    var transfer=fract(tau/24);
    var source=active===0?0:(active===1?1:2);
    var vals=[mass31,mass37,mass41];
    var colors=[BLUE,PUR,RED];
    var labels=["p = 31","p = 37","p = 41"];
    for(var i=0;i<3;i++){
      var yy=.36-i*.17;
      text(-1.39,yy+.035,labels[i],colors[i],12);
      block(-1.00,yy,vals[i]/2,colors[i],
        vals[i]+" units",.5+.5*Math.sin(tau*.8-i));
      meter(-1.39,yy-.065,.95,.5+.5*Math.sin(tau*.6-i),colors[i]);
    }

    // Moving transfer packets between the three ledgers.
    var transferX=mix(-.95,.82,fract(tau/8));
    var transferY=.02+.035*Math.sin(tau*3);
    for(var k=0;k<8;k++){
      var u=fract(tau*.18+k/8);
      var xx=mix(-1.15,-.18,u);
      var yy=.02+.045*Math.sin(u*Math.PI*2+tau);
      dot(xx,yy,.012,k%2?GOLD:BLUE);
    }
    text(-1.39,-.005,"CAPACITY TRANSFER",GOLD,10);
    text(-1.39,-.105,"30 → 36 → 40",WHITE,14);

    // PANEL B: SID graph on seven modes.
    panel(.02,.54,.98,-.05,"B / SID RELATIONAL GRAPH",
      "7-mode substrate · tension diffusion",GREEN);

    var nodes=[
      [-.56,.34],[-.29,.39],[-.42,.14],
      [.17,.35],[.43,.39],[.68,.35],[.43,.12]
    ];
    var edges=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,6],[6,3],
      [0,3],[0,4],[0,5],[0,6],[1,3],[1,4],[1,5],[1,6],
      [2,3],[2,4],[2,5],[2,6]];

    var tension=[];
    for(var n=0;n<7;n++)
      tension[n]=.5+.5*Math.sin(tau*.7+n*1.7);

    edges.forEach(function(e){
      var a=nodes[e[0]],b=nodes[e[1]];
      var v=Math.abs(tension[e[0]]-tension[e[1]]);
      line(a[0],a[1],b[0],b[1],v>.45?PUR:EDGE,1+v*2);
      particle(a[0],a[1],b[0],b[1],.16,e[0]*.13,BLUE,.009);
    });

    nodes.forEach(function(n,i){
      var r=.035+.015*tension[i];
      var color=i<3?BLUE:GREEN;
      ring(n[0],n[1],r+.012,color,1);
      dot(n[0],n[1],r,color);
      text(n[0]-.01,n[1]-.012,String(i+1),BG,10);
    });
    text(.08,-.005,"K₃ + C₄ + K₃,₄",WHITE,12);
    text(.08,-.105,"|Aut(M,R)| = 48",GREEN,11);

    // PANEL C: finite field and Frobenius.
    panel(1.02,.54,1.50,-.05,"C / F₃₇ FIELD",
      "Quadratic extension and conjugation",PUR);

    var theta=tau*1.65;
    var cx=1.25,cy=.25,rr=.12;
    var ax=cx+rr*Math.cos(theta);
    var ay=cy+rr*Math.sin(theta);
    var bx=cx+rr*Math.cos(theta+Math.PI);
    var by=cy+rr*Math.sin(theta+Math.PI);

    dot(1.12,.25,.027,BLUE);
    text(1.08,.18,"8",BLUE,10);
    ring(cx,cy,rr+.025,EDGE,1);
    line(1.12,.25,ax,ay,EDGE,1);
    line(1.12,.25,bx,by,EDGE,1);
    dot(ax,ay,.027,PUR);
    dot(bx,by,.027,PUR);
    text(ax-.04,ay-.07,"3+s",PUR,10);
    text(bx-.04,by-.07,"3−s",PUR,10);
    text(1.08,.02,"s² = 15 mod 37",WHITE,11);
    text(1.08,-.09,"15 is a non-square",RED,10);

    // PANEL D: bipolar flux engine.
    panel(-1.50,-.13,-.02,-.65,"D / MFE BIPOLAR ENGINE",
      "Counter-rotating flux · radial capacity",ORANGE);

    var fx=-.76,fy=-.39;
    var radius=.13+.045*Math.sin(tau*1.1);
    ring(fx,fy,radius,BLUE,2);
    ring(fx,fy,radius*.58,RED,2);
    for(var j=0;j<6;j++){
      var ang=tau*1.5+j*Math.PI/3;
      var x=fx+radius*Math.cos(ang);
      var y=fy+radius*Math.sin(ang);
      dot(x,y,.018,BLUE);
      var ang2=-tau*1.1+j*Math.PI/3;
      dot(fx+radius*.58*Math.cos(ang2),
          fy+radius*.58*Math.sin(ang2),.014,RED);
    }
    dot(fx,fy,.035,GOLD);
    text(-1.38,-.57,"P(E) = ½(M² + F²)",WHITE,12);
    text(-.05,-.30,"PRIMARY FLUX",BLUE,10);
    meter(-.05,-.36,.75,.5+.5*Math.sin(tau),BLUE);
    text(-.05,-.43,"COUNTER-FLUX",RED,10);
    meter(-.05,-.49,.75,.5+.5*Math.sin(tau+Math.PI),RED);
    text(-.05,-.58,"BALANCE",GOLD,10);
    meter(-.05,-.62,.75,Math.abs(Math.sin(tau*.5)),GOLD);

    // PANEL E: Γ-flow relaxation and Q boundary.
    panel(.02,-.13,1.50,-.65,"E / Γ RELAXATION + Q GATE",
      "Target approach · admissibility · residual",GOLD);

    var target=.66+.12*Math.sin(tau*.3);
    var state=.66+.12*Math.sin(tau*.3-1.1);
    var alpha=.08;
    var relaxed=state+alpha*(target-state);
    var qpass=relaxed>=.45&&relaxed<=.85;
    var qval=clamp(relaxed,.45,.85);
    var residual=Math.abs(relaxed-qval);

    text(.12,-.30,"r(t+dt) = (1−α)r + αr*",WHITE,11);
    meter(.12,-.39,1.18,(qval-.45)/.40,GREEN);
    text(.12,-.47,"Q-BOUNDARY  [0.45, 0.85]",MUTED,10);
    text(.12,-.56,"RESIDUAL  "+residual.toFixed(4),
      residual<.001?GREEN:RED,11);
    text(.12,-.62,qpass?"Q CHECK / ADMITTED":"Q CHECK / PROJECTED",
      qpass?GREEN:RED,10);

    // PANEL F: polynomial factorization and orbit.
    panel(-1.50,-.73,1.50,-.90,"F / LIVE MATHEMATICAL READOUT",
      "The 37 detour · one rational root + one quadratic orbit",PUR);

    var reveal=smooth(fract(tau/12));
    text(-1.38,-.79,
      reveal>.2?"S₃₇(X) = (X − 8)(X² − 6X − 6)":"S₃₇(X) = …",
      WHITE,13);
    text(.18,-.79,
      reveal>.7?"1 + 2 = 3 geometric roots":"Building the factorization…",
      GOLD,12);

    // Global event pulse and progress indicator.
    var progress=fract(tau/24);
    rect(-1.50,-.925,1.50,-.913,DIM);
    rect(-1.50,-.925,-1.50+3*progress,-.913,GOLD);
    text(-1.48,-.965,
      "SID: STRUCTURE   PED: CAPACITY   Γ: TRANSPORT   Q: ADMISSIBILITY",
      MUTED,9);
    text(.70,-.965,"CONTINUOUS PLAYBACK",GREEN,9);

    return out;
  })();
}
