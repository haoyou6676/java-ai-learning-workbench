import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

// Only self-contained GLB files: a model must not make its own network requests.
export function validateLearningGlb(buffer){
  if(!(buffer instanceof ArrayBuffer)||buffer.byteLength<28||buffer.byteLength>20*1024*1024)throw Error('模型需为 20 MB 以内的 GLB 文件。');
  const view=new DataView(buffer);
  if(view.getUint32(0,true)!==0x46546c67||view.getUint32(4,true)!==2||view.getUint32(8,true)!==buffer.byteLength||view.getUint32(16,true)!==0x4e4f534a)throw Error('模型文件不符合 GLB 2.0 格式。');
  const size=view.getUint32(12,true);if(size>2*1024*1024||size+20>buffer.byteLength)throw Error('模型结构信息过大或不完整。');
  const data=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,size)).trim());
  function inspect(value){if(!value||typeof value!=='object')return;for(const [key,item] of Object.entries(value)){if(key==='uri')throw Error('模型包含外部资源，请由学校服务提供资源内嵌的 GLB 文件。');if(key==='mimeType'&&!['image/png','image/jpeg','image/webp'].includes(item))throw Error('模型包含暂不支持的纹理格式。');inspect(item);}}
  inspect(data);
  if(data.extensionsRequired?.some(value=>['KHR_draco_mesh_compression','KHR_texture_basisu','EXT_meshopt_compression'].includes(value)))throw Error('请提供未使用专用压缩的 GLB 模型。');
  return data;
}
export async function createLearningModel(root,{buffer=null,demo=false}={}){
  root.innerHTML='<div class="model-stage"></div><div class="model-controls"><label>观察部件<select aria-label="观察部件"></select></label><label>分件观察<input aria-label="分件观察" type="range" min="0" max="100" value="0"></label><button type="button" class="quiet">恢复视角</button></div><p class="model-caption"></p>';
  const stage=root.querySelector('.model-stage'),select=root.querySelector('select'),slider=root.querySelector('input'),reset=root.querySelector('button'),caption=root.querySelector('.model-caption');
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.01,100);scene.background=new THREE.Color('#f5f5f0');
  const holder=new THREE.Group();scene.add(holder,new THREE.HemisphereLight(0xffffff,0x777d77,2.5));const light=new THREE.DirectionalLight(0xffffff,3);light.position.set(3,5,4);scene.add(light);
  let renderer,controls,frame=0,disposed=false,resizeObserver,parts=[];
  function draw(){frame=0;if(disposed)return;controls.update();renderer.render(scene,camera);}
  function invalidate(){if(!disposed&&!frame)frame=requestAnimationFrame(draw);}
  function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);resizeObserver?.disconnect();controls?.dispose();const resources=new Set();scene.traverse(object=>{if(object.geometry)resources.add(object.geometry);for(const material of [object.material].flat().filter(Boolean)){resources.add(material);for(const value of Object.values(material))if(value?.isTexture)resources.add(value);}});for(const resource of resources)resource.dispose();renderer?.dispose();renderer?.forceContextLoss();}
  try{
    let model;
    if(demo){
      model=new THREE.Group();const colors=[0xc6aa76,0xa8bdc8,0xc4c6a8,0xd2b7a7];
      for(let i=0;i<4;i++){const mesh=new THREE.Mesh(new THREE.BoxGeometry(.94,.94,1.8),new THREE.MeshStandardMaterial({color:colors[i],roughness:.65,metalness:.08}));mesh.position.set(i%2-.5,Math.floor(i/2)-.5,0);mesh.userData={learningPart:true,learningLabel:['左下块','右下块','左上块','右上块'][i]};model.add(mesh);}
    }else{validateLearningGlb(buffer);model=(await new GLTFLoader().parseAsync(buffer,'')).scene;}
    holder.add(model);
    let vertices=0,meshes=0;model.traverse(object=>{if(object.isMesh){meshes++;vertices+=object.geometry?.attributes.position?.count||0;}});if(meshes>256||vertices>1000000)throw Error('模型过于复杂，请生成适合网页教学的简化版本。');
    const box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());if(box.isEmpty()||!Number.isFinite(size.length())||size.length()<.000001)throw Error('模型没有可显示的结构。');
    model.position.sub(center);holder.scale.setScalar(2.6/Math.max(size.x,size.y,size.z));scene.updateMatrixWorld(true);
    model.traverse(object=>{if(object.userData.learningPart===true&&!parts.some(part=>{for(let parent=object.parent;parent;parent=parent.parent)if(parent===part.object)return true;return false;})){
      const direction=new THREE.Box3().setFromObject(object).getCenter(new THREE.Vector3());if(direction.lengthSq()<.001)direction.set(parts.length%2?1:-1,.4,0);direction.normalize().multiplyScalar(.9);
      const delta=object.parent.worldToLocal(direction.clone()).sub(object.parent.worldToLocal(new THREE.Vector3()));parts.push({object,position:object.position.clone(),delta,label:String(object.userData.learningLabel||object.name||'部件').slice(0,100)});
    }});if(parts.length>64)throw Error('模型的分件过多，请提供不超过 64 个教学分件。');
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));stage.append(renderer.domElement);renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','三维模型。拖动或用方向键旋转，滚轮、双指或加减键缩放。下方可选择和分开部件。');
    camera.position.set(4,3.1,4.6);controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=!matchMedia('(prefers-reduced-motion: reduce)').matches;controls.enablePan=false;controls.minDistance=2;controls.maxDistance=12;controls.update();controls.saveState();controls.addEventListener('change',invalidate);
    renderer.domElement.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-'].includes(event.key))return;event.preventDefault();const spherical=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));if(event.key==='ArrowLeft')spherical.theta-=.15;if(event.key==='ArrowRight')spherical.theta+=.15;if(event.key==='ArrowUp')spherical.phi-=.15;if(event.key==='ArrowDown')spherical.phi+=.15;if(['+','='].includes(event.key))spherical.radius/=1.15;if(event.key==='-')spherical.radius*=1.15;spherical.makeSafe();spherical.radius=Math.max(controls.minDistance,Math.min(controls.maxDistance,spherical.radius));camera.position.setFromSpherical(spherical).add(controls.target);controls.update();invalidate();});
    select.add(new Option('显示全部',''));parts.forEach((part,index)=>select.add(new Option(part.label,String(index))));select.disabled=!parts.length;slider.disabled=parts.length<2;
    const baseCaption=demo?'本地交互演示 · 四块积木的组合，未使用 AI 生成。':'拖动模型旋转，滚轮或双指缩放。';
    caption.textContent=baseCaption+(parts.length<2?' 此模型未提供可分开的部件。':' 用滑杆分开部件，观察它们原本的位置。');
    select.addEventListener('change',()=>{parts.forEach((part,index)=>{part.object.visible=select.value===''||Number(select.value)===index;});invalidate();});
    slider.addEventListener('input',()=>{const amount=Number(slider.value)/100;for(const part of parts)part.object.position.copy(part.position).addScaledVector(part.delta,amount);invalidate();});
    reset.addEventListener('click',()=>{select.value='';slider.value='0';for(const part of parts){part.object.visible=true;part.object.position.copy(part.position);}controls.reset();invalidate();});
    function resize(){const width=stage.clientWidth,height=stage.clientHeight;if(!width||!height)return;camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false);invalidate();}
    resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage);resize();
    renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();if(!disposed)caption.textContent='三维显示暂时中断，请收起后重新打开。';});
    return {dispose};
  }catch(error){dispose();root.replaceChildren();throw error;}
}
