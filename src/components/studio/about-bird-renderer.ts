/** Minimal WebGL2 renderer for the bird: one mesh, one sun, soft shadows. */
import { BODY, buildBird, HIP, STRIDE } from "./about-bird-model";

/** Body angle of the standing bird; its feet rest on the canvas centre. */
export const PERCH_PITCH = 0.62;

export interface BirdPose {
  /** Wing beat angle, radians. */
  phase: number;
  /** Stroke strength: 1 is flapping, near 0 is gliding. */
  power: number;
  /** Heading, climb and bank, radians. */
  yaw: number;
  pitch: number;
  roll: number;
  /** 0 wings in flight, 1 folded against the body. */
  fold: number;
  /** 0 legs tucked back, 1 lowered and level with the ground. */
  legs: number;
  /** Feet thrown forward to meet the perch, radians. */
  reach: number;
  headTurn: number;
  headNod: number;
  /** Raises the tail tip, radians. */
  tail: number;
  /** How far the body sinks on bending legs; the feet stay where they are. */
  crouch: number;
  /** 0 in flight, 1 standing: brings the feet under the body and level. */
  ground: number;
  /** Balancing rock of the body about the hips, radians. */
  lean: number;
}

const list = (column: number) => BODY.map((row) => row[column]!.toFixed(3)).join(",");

const VERTEX = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUv;
layout(location=3) in vec3 aColour;
layout(location=4) in vec3 aUnder;
layout(location=5) in vec4 aData;
uniform mat4 uModel, uViewProj, uLight;
uniform float uPhase, uPower, uPitch, uFold, uLegs, uReach, uHeadTurn, uHeadNod, uTail, uCrouch, uGround, uLean;
out vec3 vNormal, vWorld, vColour, vUnder;
out vec4 vShadow, vData;
out vec2 vUv;

const float BX[${BODY.length}]=float[](${list(0)});
const float BY[${BODY.length}]=float[](${list(1)});
const float BH[${BODY.length}]=float[](${list(2)});
const float BW[${BODY.length}]=float[](${list(3)});
// Centre height, half height and half width of the body at x.
vec3 section(float x){
  int i=0;
  while(i<${BODY.length - 2}&&x>BX[i+1]) i++;
  float t=clamp((x-BX[i])/(BX[i+1]-BX[i]),0.,1.);
  return vec3(mix(BY[i],BY[i+1],t),mix(BH[i],BH[i+1],t),mix(BW[i],BW[i+1],t));
}
vec2 turn(vec2 v, float a){return vec2(v.x*cos(a)-v.y*sin(a), v.x*sin(a)+v.y*cos(a));}

// Positive angles raise the wing tip on either side.
vec3 raise(vec3 v, float angle, float side){
  float c=cos(angle), s=sin(angle), span=v.z*side;
  return vec3(v.x, v.y*c+span*s, (-v.y*s+span*c)*side);
}
void main(){
  vec3 p=aPos, n=aNormal;
  // 0 at the hips, 1 at the feet.
  float shin=clamp((${HIP.y.toFixed(3)}-aPos.y)/${(HIP.drop - 0.028).toFixed(3)},0.,1.);
  int part=int(aData.x+.5);
  float side=aData.y;
  if(part==2){
    vec3 shoulder=vec3(.2,.13,.22*side);
    vec3 q=p-shoulder;
    float span=max(q.z*side,0.);
    float upstroke=max(cos(uPhase),0.)*uPower;
    float inner=(.78*sin(uPhase)+.05)*uPower+(1.-uPower)*.16;
    float outer=.62*sin(uPhase-1.)*uPower;
    float hand=smoothstep(.5,.9,span);
    // The hand sweeps back and draws in on the way up, and the tips bend.
    q.x-=upstroke*.5*max(span-.6,0.);
    q.z*=1.-upstroke*.14*hand;
    q.y-=.075*cos(uPhase)*uPower*span*span;
    // The wing twists through the stroke, so it never flattens to a line.
    float twist=(.2-.38*cos(uPhase)*uPower)*smoothstep(.1,.9,span);
    q.xy=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*q.xy;
    n.xy=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*n.xy;
    vec3 wrist=vec3(0.,0.,.7*side);
    q=raise(q-wrist,outer*hand,side)+wrist;
    n=raise(n,outer*hand,side);
    q=raise(q,inner,side);
    n=raise(n,inner,side);
    p=q+shoulder;

    // Folded, the same feathers lie back along the flank towards the tail.
    float reach=max(aPos.z*side-.22,0.);
    float chord=max(.34+(reach<.72?reach*.2:.144-(reach-.72)*.26)-aPos.x,0.);
    float layer=aPos.y-.13;
    float x=max(.44-(chord*.8+reach*.5)*.98,-1.4);
    float a=clamp(mix(1.4,.5,smoothstep(.15,1.6,reach))+(chord-.25)*.5,.3,2.);
    vec3 body=section(x);
    vec3 rest=vec3(x, body.x+(max(body.y,.11)+.04+layer)*cos(a), side*(max(body.z,.1)+.045+layer*1.3)*sin(a));
    float f=smoothstep(0.,1.,uFold);
    p=mix(p,rest,f);
    p.z+=side*sin(f*3.14159)*.14;
    n=normalize(mix(n,vec3(0.,cos(a),side*sin(a)),f));
  } else if(part==5){
    vec3 hip=vec3(${HIP.x.toFixed(3)},${HIP.y.toFixed(3)},${HIP.z.toFixed(3)}*side);
    vec3 q=(p-hip)*mix(.55,1.,uLegs);
    float a=mix(-1.45,uReach-uPitch,uLegs);
    q.xy=turn(q.xy,a); n.xy=turn(n.xy,a);
    p=hip+q;
    // Standing, the feet sit under the weight and the joint bends backwards,
    // further still as the bird settles into the landing.
    vec2 ground=turn(vec2(-${HIP.under.toFixed(3)},0.),-uPitch);
    vec2 joint=turn(vec2(-(.035+max(uCrouch,0.)*.9),0.),-uPitch);
    p.xy+=ground*shin*uGround+joint*sin(shin*3.14159)*uGround;
  } else {
    if(part==6){
      vec3 root=vec3(-.75,.03,0.);
      vec3 q=p-root;
      q.xy=turn(q.xy,-uTail); n.xy=turn(n.xy,-uTail);
      p=root+q;
    }
    // Head, beak and eyes turn together about the neck.
    float w=smoothstep(.42,.74,aPos.x);
    vec3 neck=vec3(.55,.15,0.);
    vec3 q=p-neck;
    q.xz=turn(q.xz,uHeadTurn*w); n.xz=turn(n.xz,uHeadTurn*w);
    q.xy=turn(q.xy,uHeadNod*w); n.xy=turn(n.xy,uHeadNod*w);
    p=neck+q;
  }
  if(part!=5){
    vec2 hips=vec2(${HIP.x.toFixed(3)},${HIP.y.toFixed(3)});
    p.xy=hips+turn(p.xy-hips,uLean);
    n.xy=turn(n.xy,uLean);
  }
  vec4 world=uModel*vec4(p,1.);
  // The body dips on its legs while the soles stay planted.
  float planted=part==5?shin:0.;
  world.y-=uCrouch*(1.-planted);
  if(part==5) world.y-=side*${HIP.level.toFixed(3)}*uGround*shin;
  vWorld=world.xyz;
  vNormal=mat3(uModel)*n;
  vColour=aColour; vUnder=aUnder; vUv=aUv; vData=aData;
  vShadow=uLight*world;
  gl_Position=uViewProj*world;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vNormal, vWorld, vColour, vUnder;
in vec4 vShadow, vData;
in vec2 vUv;
uniform vec3 uEye, uSun;
uniform highp sampler2DShadow uMap;
out vec4 colour;

float hash(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55);}
vec3 linear(vec3 c){return pow(c,vec3(2.2));}

void main(){
  int part=int(vData.x+.5);
  bool vane=part==1||part==2||part==6;
  float across=abs(vUv.x), along=vUv.y;
  if(vane){
    // Rounded tip and narrow quill, with a few splits between barbs.
    float width=sqrt(clamp(1.-pow(abs(along*2.-1.02),2.6),0.,1.))*mix(.55,1.,smoothstep(0.,.3,along));
    float split=step(.93,hash(vec2(floor((along-across*.3)*26.),vData.z*91.+sign(vUv.x))));
    if(across>width-split*.3*smoothstep(.35,.8,across)) discard;
  }
  vec3 view=normalize(uEye-vWorld);
  vec3 n=normalize(vNormal);
  bool under=dot(n,view)<0.;
  if(under) n=-n;
  vec3 base=linear(under&&vane?vUnder:vColour);
  float rough=1.;
  if(vane){
    float barbs=sin((along*1.3-across*.55)*(part==2?95.:48.)+vData.z*40.);
    base*=.9+.13*barbs+.12*(vData.z-.5);
    base*=mix(.62,1.12,smoothstep(0.,.55,along));
    float quill=1.-smoothstep(.02,.09,across);
    base=mix(base,base*.45+vec3(.04),quill*(part==2?.8:.35));
    base*=1.-.3*smoothstep(.7,1.,across);
  }
  if(part==3) rough=.25;
  if(part==4) rough=.06;

  vec3 s=vShadow.xyz/vShadow.w*.5+.5;
  float lit=0.;
  for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++)
    lit+=texture(uMap,vec3(s.xy+vec2(x,y)/900.,s.z-.004));
  lit/=9.;

  float sun=max(dot(n,uSun),0.);
  float wrap=max(dot(n,uSun)*.5+.5,0.);
  vec3 sky=mix(vec3(.34,.25,.17),vec3(.72,.8,.95),n.y*.5+.5);
  vec3 light=vec3(2.35,2.05,1.68)*(sun*.8+wrap*wrap*.2)*mix(.25,1.,lit)+sky*.62;
  vec3 result=base*light;

  // Blue plumage shifts towards turquoise at glancing angles.
  float rim=pow(1.-max(dot(n,view),0.),3.);
  float blue=clamp((base.b-base.r)*4.,0.,1.);
  result+=vec3(.01,.2,.28)*blue*vData.w*(rim+.35*pow(max(dot(n,normalize(uSun+view)),0.),10.))*mix(.4,1.,lit);
  result+=vec3(.5,.42,.3)*rim*.12;
  if(part==3||part==4){
    float gloss=pow(max(dot(reflect(-view,n),uSun),0.),part==4?240.:40.);
    result+=vec3(1.)*gloss*(part==4?3.:.5);
    result+=vec3(.5,.55,.65)*rim*(part==4?.5:.15);
  }
  result=clamp((result*(2.51*result+.03))/(result*(2.43*result+.59)+.14),0.,1.);
  colour=vec4(pow(result,vec3(1./2.2)),1.);
}`;

const DEPTH = `#version 300 es
precision highp float;
in vec4 vData; in vec2 vUv;
void main(){
  int part=int(vData.x+.5);
  if((part==1||part==2||part==6)&&abs(vUv.x)>sqrt(clamp(1.-pow(abs(vUv.y*2.-1.02),2.6),0.,1.))) discard;
}`;

type Matrix = number[];
const multiply = (a: Matrix, b: Matrix): Matrix =>
  Array.from({ length: 16 }, (_, i) => {
    let sum = 0;
    for (let k = 0; k < 4; k += 1) sum += a[k * 4 + (i % 4)]! * b[Math.floor(i / 4) * 4 + k]!;
    return sum;
  });
const rotate = (axis: 0 | 1 | 2, angle: number): Matrix => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  if (axis === 0) return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
  if (axis === 1) return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
};
const translate = (x: number, y: number, z: number): Matrix => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const lookAt = (eye: number[]): Matrix => {
  const length = Math.hypot(...eye);
  const [fx, fy, fz] = eye.map((v) => v / length) as [number, number, number];
  const flat = Math.hypot(fx, fz);
  const [rx, rz] = [fz / flat, -fx / flat];
  const [ux, uy, uz] = [fy * rz, fz * rx - fx * rz, -fy * rx];
  return [rx, ux, fx, 0, 0, uy, fy, 0, rz, uz, fz, 0, 0, 0, -length, 1];
};

const SUN = [-0.55, 0.68, 0.48].map((v) => v / Math.hypot(0.55, 0.68, 0.48));
const EYE = [0, 3.2, 10];
/** Half the height the camera sees, in model units. */
const VIEW = 2.55;
const MAP_SIZE = 1024;

export function createBirdRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return null;

  const compile = (vertex: string, fragment: string) => {
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Bird shader failed to link:", gl.getProgramInfoLog(program));
      return null;
    }
    return program;
  };
  const main = compile(VERTEX, FRAGMENT);
  const depth = compile(VERTEX, DEPTH);
  if (!main || !depth) return null;

  const mesh = buildBird();
  const array = gl.createVertexArray();
  gl.bindVertexArray(array);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  let offset = 0;
  [3, 3, 2, 3, 3, 4].forEach((size, location) => {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, STRIDE * 4, offset * 4);
    offset += size;
  });

  const map = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, map);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, MAP_SIZE, MAP_SIZE);
  for (const [name, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE],
  ] as const) {
    gl.texParameteri(gl.TEXTURE_2D, name, value);
  }
  const framebuffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map, 0);

  // Orthographic view from the sun, wide enough for both wings.
  const reach = 2.8;
  const light = multiply(
    [1 / reach, 0, 0, 0, 0, 1 / reach, 0, 0, 0, 0, -1 / reach, 0, 0, 0, 0, 1],
    lookAt(SUN.map((v) => v * 4))
  );
  light[14] = 0;

  // Perspective with a long lens, so the far wing is visibly smaller.
  const focal = Math.hypot(...EYE) / VIEW;
  const [near, far] = [4, 18];
  const projection = [focal, 0, 0, 0, 0, focal, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
  const viewProjection = multiply(projection, lookAt(EYE));

  const uniform = (program: WebGLProgram, name: string) => gl.getUniformLocation(program, name);
  const uniforms = [depth, main].map((program) => ({
    program,
    model: uniform(program, "uModel"),
    viewProjection: uniform(program, "uViewProj"),
    light: uniform(program, "uLight"),
    phase: uniform(program, "uPhase"),
    power: uniform(program, "uPower"),
    joints: ["uPitch", "uFold", "uLegs", "uReach", "uHeadTurn", "uHeadNod", "uTail", "uCrouch", "uGround", "uLean"].map((name) =>
      uniform(program, name)
    ),
  }));
  gl.useProgram(main);
  gl.uniform3fv(uniform(main, "uEye"), EYE);
  gl.uniform3fv(uniform(main, "uSun"), SUN);
  gl.uniform1i(uniform(main, "uMap"), 0);
  gl.enable(gl.DEPTH_TEST);

  // The point between the soles when standing: the pivot for every pose.
  const c = Math.cos(PERCH_PITCH);
  const s = Math.sin(PERCH_PITCH);
  const sole = (forward: number, drop: number) => [
    HIP.x + forward * c - drop * s,
    HIP.y - forward * s - drop * c,
    0,
  ];
  const flying = sole(HIP.forward, HIP.drop);
  const standing = sole(HIP.forward - HIP.under, HIP.drop + HIP.pad);

  return {
    render(pose: BirdPose) {
      // The body lifts on the downstroke and settles on the upstroke.
      // Once standing, wingbeats no longer lift the feet off the perch.
      const bob = 0.09 * Math.sin(pose.phase + 0.6) * pose.power * (1 - pose.ground);
      const foot = flying.map((value, i) => value + (standing[i]! - value) * pose.ground);
      const model = [
        translate(0, bob, 0),
        rotate(1, pose.yaw),
        rotate(2, pose.pitch),
        rotate(0, pose.roll),
        translate(-foot[0]!, -foot[1]!, -foot[2]!),
      ].reduce(multiply);
      const count = mesh.length / STRIDE;

      uniforms.forEach((u, pass) => {
        gl.bindFramebuffer(gl.FRAMEBUFFER, pass === 0 ? framebuffer : null);
        const size = pass === 0 ? [MAP_SIZE, MAP_SIZE] : [canvas.width, canvas.height];
        gl.viewport(0, 0, size[0]!, size[1]!);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.useProgram(u.program);
        // The map may not be bound for reading while it is being written.
        gl.bindTexture(gl.TEXTURE_2D, pass === 0 ? null : map);
        gl.uniformMatrix4fv(u.model, false, model);
        gl.uniformMatrix4fv(u.viewProjection, false, pass === 0 ? light : viewProjection);
        gl.uniformMatrix4fv(u.light, false, light);
        gl.uniform1f(u.phase, pose.phase);
        gl.uniform1f(u.power, pose.power);
        [
          pose.pitch, pose.fold, pose.legs, pose.reach, pose.headTurn, pose.headNod, pose.tail,
          pose.crouch, pose.ground, pose.lean,
        ].forEach(
          (value, index) => gl.uniform1f(u.joints[index]!, value)
        );
        gl.drawArrays(gl.TRIANGLES, 0, count);
      });
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(array);
      gl.deleteTexture(map);
      gl.deleteFramebuffer(framebuffer);
      gl.deleteProgram(main);
      gl.deleteProgram(depth);
    },
  };
}
