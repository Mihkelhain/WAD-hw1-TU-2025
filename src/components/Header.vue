<template>
  <header>
    <nav>
      <!-- vue-routeri sisemine navigeerimine -->
      <router-link to="/">Main Page</router-link>
      <router-link to="/signup">Signup</router-link>
    </nav>
  </header>
</template>

<script>
export default {
  name: "Header"
}
</script>

<style>
nav {
    display: flex;
    justify-content: space-between;
    background-color: #B5C9C3;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
}
nav a {
  color: black;
  margin-right: 15px;
  text-decoration: none;
  font-size: larger;
  font-weight: bolder;
  
}
nav a:hover {
  text-decoration: underline;
}
</style>
