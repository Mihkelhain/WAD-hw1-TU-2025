<template>
  <div class="main-container">
    <div class="left-side-pillar"></div>
    <div class="post-content">
      <Post v-for="post in posts" :key="post.id" :postId="post.id" />
    </div>
    <div class="right-side-pillar"></div>
    
  </div>
    <div class="resetbutton">
    <button class="reset-btn" @click="resetLikes">Reset Likes</button>
    </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Post from '../components/Post.vue'

export default {
  components: { Post },
  computed: {
    ...mapGetters(['allPosts']),
    posts() {
      return this.allPosts
    }
  },
  methods: {
    resetLikes() {
      this.$store.dispatch('resetLikes')
    }
}
}
</script>

<style scoped>
.main-container {
  display: flex;
  justify-content: center;
  background-color: #cfd8d7;
  
}

.left-side-pillar,
.right-side-pillar {
  width: 15%;
  background-color: #B5C9C3;
  height: auto;
  border-radius: 8px;
  margin-top: 2vh;
}

.post-content {
  width: 70%; 
  margin: 0 20px;  
  background-color: f2f2f2;
  box-sizing: border-box;
}
.resetbutton {
    padding: 5px 0 0 0;
    display: flex;
    justify-content: center;  
}
.reset-btn {
    border-radius: 10px;
    border: none;
    background-color: #9F9AA4;
    height: 2.5vh;
    width: 8vw;
}
@media screen and (max-width: 768px) {
 
.left-side-pillar, .right-side-pillar {
    display: none;
  }

.post-content {
    width: 100%;
    margin: 0;
  }
}
</style>
