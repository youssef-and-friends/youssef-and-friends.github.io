import * as THREE from './three.module.min.js';
import { GLTFLoader } from './GLTFLoader.js';
import * as SkeletonUtils from './SkeletonUtils.js';
window.THREE = Object.assign({}, THREE, { GLTFLoader, SkeletonUtils });
