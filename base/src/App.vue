<script setup></script>

<template>
	<div class="main-app">
		<header class="main-app-header">
			<h1>Qiankun Vue3 Demo - 主应用</h1>
			<nav>
				<router-link to="/">主页</router-link>
				<router-link to="/micro-vue3">访问Vue3子应用</router-link>
			</nav>
		</header>
		<router-view />
		<div id="micro-container"></div>
	</div>
</template>

<style scoped>
.main-app-header {
	text-align: center;
	padding: 20px;
	background: #f0f2f5;
}
nav > a {
	margin: 0 15px;
	text-decoration: none;
	color: #2c3e50;
	font-weight: bold;
}
nav > a.router-link-exact-active {
	color: #42b983;
}
</style>
