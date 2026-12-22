const frame = document.querySelector('iframe');
window.addEventListener('message', e => {
  if (e.origin === location.origin && e.source === frame.contentWindow && e.data === 'work-ready') {
    frame.hidden = false;
    document.querySelector('.fallback').hidden = true;
  }
});
const strip = document.querySelector('.strip div');
const words = document.querySelector('.strip').ariaLabel.split(', ');
strip.innerHTML = words.map(w=>'<svg><use href="#sun"/></svg>'+w).join('').repeat(4);

const canvas = document.querySelector('canvas');
const portrait = new Image();
portrait.onload = () => {
  let render;
  try { render = meshRenderer(canvas, portrait); }
  catch(error) {
    canvas.style.background = 'url(surya.png) center top / 100% auto no-repeat';
    render = (x,y)=>canvas.style.transform='perspective(900px) rotateY('+x+'rad) rotateX('+y+'rad)';
  }
  let yaw=0, pitch=0, drag;
  function turn(x,y){
    yaw=Math.max(-.54,Math.min(.54,x));
    pitch=Math.max(-.28,Math.min(.28,y));
    render(yaw,pitch);
  }
  turn(0,0);
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,yaw,pitch};
  };
  canvas.onpointermove=e=>{
    if(drag) turn(drag.yaw+(e.clientX-drag.x)/canvas.clientWidth*1.6,
                  drag.pitch+(e.clientY-drag.y)/canvas.clientHeight*1.4);
  };
  canvas.onlostpointercapture=()=>drag=null;
  canvas.ondblclick=()=>turn(0,0);
  canvas.onkeydown=e=>{
    const d={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,-.08],ArrowDown:[0,.08],Home:[-yaw,-pitch]}[e.key];
    if(d){e.preventDefault();turn(yaw+d[0],pitch+d[1]);}
  };
};
portrait.src='surya.png';

// A textured relief. Depth follows the forehead, cheekbones, nose,
// chin and collar in the supplied front and profile references.
function meshRenderer(canvas, photo){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
  if(!gl) throw Error('WebGL unavailable');
  const program=gl.createProgram();
  function shader(type,source){
    const s=gl.createShader(type);
    gl.shaderSource(s,source);
    gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec2 uv;
    varying vec2 tex;
    uniform vec2 angle;
    float bell(vec2 p){return exp(-dot(p,p));}
    void main(){
      tex=uv;
      vec2 p=(uv-vec2(.51,.33))*vec2(2.,2.69);
      float weight=1.-smoothstep(.48,1.04,p.y);
      float z=.42*bell(p/vec2(.56,.86))
        +.115*bell((p-vec2(.0,.19))/vec2(.095,.14))
        +.09*bell((p-vec2(.0,.51))/vec2(.23,.14))
        +.055*bell((abs(p)-vec2(.24,.17))/vec2(.14,.12));
      vec2 a=angle*weight;
      float x=p.x*cos(a.x)+z*sin(a.x);
      float depth=z*cos(a.x)-p.x*sin(a.x);
      float y=p.y*cos(a.y)+depth*sin(a.y);
      gl_Position=vec4(x,.13-y*.88,-.5*depth,1.);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    varying vec2 tex;
    uniform sampler2D photo;
    void main(){
      vec4 c=texture2D(photo,tex);
      if(c.a<.12)discard;
      gl_FragColor=c;
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link failed');
  gl.useProgram(program);
  const vertices=[],indices=[],n=120;
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
    vertices.push(i/n,j/n);
    const k=j*(n+1)+i;
    if(i<n && j<n)indices.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1);
  }
  function buffer(target,data){
    gl.bindBuffer(target,gl.createBuffer());
    gl.bufferData(target,data,gl.STATIC_DRAW);
  }
  buffer(gl.ARRAY_BUFFER,new Float32Array(vertices));
  buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices));
  const uv=gl.getAttribLocation(program,'uv');
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
  const angle=gl.getUniformLocation(program,'angle');
  gl.enable(gl.DEPTH_TEST);
  return (x,y)=>{
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(angle,x,y);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
  };
}
