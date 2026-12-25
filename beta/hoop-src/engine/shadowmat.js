import { THREE } from '../util.js';
import { BONES } from '../shaders/toon.js';
export const bodyShadow = B => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { B }, vertexShader: `uniform mat4 B[${BONES}];attribute vec4 bi,bw;void main(){mat4 s=B[int(bi.x)]*bw.x+B[int(bi.y)]*bw.y+B[int(bi.z)]*bw.z+B[int(bi.w)]*bw.w;gl_Position=projectionMatrix*viewMatrix*modelMatrix*s*vec4(position,1.);}`, fragmentShader: 'void main(){gl_FragColor=vec4(1.);}' });
export const plainShadow = () => new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
