// Original companion files. The same sources are shown in lessons and shipped in the starter.
export const vueFiles={
'src/components/EditableRow.vue':`<script setup>import {ref} from 'vue';const props=defineProps({item:{type:Object,required:true}});const note=ref(props.item.name);</script><template><li><label>{{item.name}}笔记<input v-model="note"></label></li></template>`,
'src/main.js':`import {createApp} from 'vue';
import {createPinia} from 'pinia';
import App from './App.vue';
import {router} from './router.js';
import './style.css';
createApp(App).use(createPinia()).use(router).mount('#app');`,
'src/components/LessonCard.vue':`<script setup>
defineProps({name:{type:String,required:true},minutes:{type:Number,default:0}});
const emit=defineEmits(['done']);
</script>
<template><article><h2>{{name}}</h2><p>{{minutes}}分钟</p><button @click="emit('done',name)">完成{{name}}</button></article></template>`,
'src/components/StudyCard.vue':`<template><section class="study-card"><header><slot name="title">学习提示</slot></header><slot>暂无内容</slot></section></template>`,
'src/components/ScopedList.vue':`<script setup>defineProps({items:{type:Array,required:true}});</script>
<template><ul><li v-for="(item,index) in items" :key="item.id"><slot :item="item" :index="index">{{item.name}}</slot></li></ul></template>`,
'src/components/ModelField.vue':`<script setup>
defineProps({label:{type:String,default:'目标'}});
const model=defineModel({type:String,required:true});
</script>
<template><label>{{label}}<input v-model="model"></label></template>`,
'src/components/ForwardButton.vue':`<script setup>defineOptions({inheritAttrs:false});</script>
<template><section><button v-bind="$attrs"><slot>继续</slot></button></section></template>`,
'src/components/ProgressReader.vue':`<script setup>import {inject} from 'vue';const progress=inject('progress');</script>
<template><p>共享:{{progress.count.value}}课</p><button @click="progress.add">共享加一</button></template>`,
'src/components/PageCounter.vue':`<script setup>import {ref} from 'vue';const count=ref(0);</script>
<template><button @click="count++">页内:{{count}}</button></template>`,
'src/components/AsyncDetail.vue':`<template><p>按需加载的课程细节</p></template>`,
'src/components/BrokenLesson.vue':`<script setup>import {computed} from 'vue';const props=defineProps({broken:Boolean});const message=computed(()=>{if(props.broken)throw Error('教学模拟故障');return '正常课程内容';});</script>
<template><p>{{message}}</p></template>`,
'src/composables/useCounter.js':`import {ref} from 'vue';
export function useCounter(initial=0){const count=ref(initial);function add(){count.value++;}return {count,add};}`,
'src/stores/progress.js':`import {defineStore} from 'pinia';
export const useProgressStore=defineStore('progress',{
 state:()=>({count:0,items:[],pending:false,error:''}),
 getters:{total:state=>state.items.length},
 actions:{add(){this.count++;},async load(mode='ok'){
  if(this.pending)return;this.pending=true;this.error='';this.items=[];
  try{const r=await fetch('/api/lessons?mode='+encodeURIComponent(mode));if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();if(!data||typeof data!=='object'||Array.isArray(data)||!Array.isArray(data.items)||!data.items.every(x=>x&&typeof x.id==='string'&&typeof x.title==='string'))throw Error('课程格式不符');this.items=data.items;}
  catch(e){this.error=e.message;}finally{this.pending=false;}
 }}
});`,
'src/router.js':`import {createRouter,createWebHashHistory} from 'vue-router';
import HomeView from './pages/HomeView.vue';
import LessonView from './pages/LessonView.vue';
import WorkspaceView from './pages/WorkspaceView.vue';
import PlanView from './pages/PlanView.vue';
import PracticeView from './pages/PracticeView.vue';
import NotFoundView from './pages/NotFoundView.vue';
export const router=createRouter({history:createWebHashHistory(),routes:[
 {path:'/',component:HomeView},{path:'/lesson/:id',name:'lesson',component:LessonView},
 {path:'/workspace',component:WorkspaceView,children:[{path:'plan',component:PlanView}]},
 {path:'/practice',component:PracticeView,meta:{needsReady:true}},
 {path:'/:pathMatch(.*)*',component:NotFoundView}
]});`,
'src/pages/HomeView.vue':`<template><h2>课程首页</h2></template>`,
'src/pages/LessonView.vue':`<script setup>import {useRoute} from 'vue-router';const route=useRoute();</script><template><h2>课程:{{route.params.id}}</h2></template>`,
'src/pages/WorkspaceView.vue':`<script setup>import {RouterView} from 'vue-router';</script><template><section><h2>学习空间</h2><RouterView/></section></template>`,
'src/pages/PlanView.vue':`<template><h3>本周计划</h3></template>`,
'src/pages/PracticeView.vue':`<template><h2>练习区（前端演示）</h2></template>`,
'src/pages/NotFoundView.vue':`<template><h2>未找到页面</h2></template>`,
'src/summary.js':`export function summarize(items){if(!Array.isArray(items)||!items.every(x=>x&&typeof x.done==='boolean'))throw TypeError('需要含布尔done的记录数组');return {total:items.length,completed:items.filter(x=>x.done).length};}`,
'tests/summary.test.mjs':`import assert from 'node:assert/strict';import {summarize} from '../src/summary.js';
const items=[{done:true},{done:false}];assert.deepEqual(summarize(items),{total:2,completed:1});assert.deepEqual(items,[{done:true},{done:false}]);assert.deepEqual(summarize([]),{total:0,completed:0});assert.throws(()=>summarize([{done:'yes'}]),TypeError);console.log('Vue清单规则：普通、空值、非法输入、不改原数据通过');`
};
