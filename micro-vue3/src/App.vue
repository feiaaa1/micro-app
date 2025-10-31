<template>
	<div class="micro-app-container">
		<h2>这里是 Vue3 子应用的内容</h2>
		<img alt="Vue logo" src="./assets/logo.png" />
		<HelloWorld msg="Hello from Micro Vue 3 App" />
	</div>
</template>

<script setup>
import HelloWorld from "./components/HgitelloWorld.vue";
</script>

<style>
.micro-app-container {
	padding: 20px;
	border: 2px dashed #ccc;
	text-align: center;
}
</style>
