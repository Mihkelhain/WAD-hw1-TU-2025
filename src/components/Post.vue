<template>
  <div class="everypost">
    <!-- Kontrollime, kas avatar on määratud -->
    <div class="postHeader">
        <img v-if="post.avatar" :src="post.avatar" alt="Author Avatar" class="avatar" />
    
        <h3>{{ post.author }}</h3>
        <span>{{ post.date }}</span>
    </div>
    
    
    <!-- Kontrollime, kas postImage pole tühi ega "null" -->
    <img v-if="post.postImage && post.postImage !== 'null'" :src="post.postImage" alt="Post Image" class="post-image" />

    <p>{{ post.text }}</p>
    <div class="postfooter">
        <img @click="likePost" src="images/tothewall.png" style="cursor: pointer;"/>
        <span>{{ post.likes }} likes</span>
    </div>
  </div>
</template>

<script>
export default {
  props: ['postId'],
  computed: {
    post() {
      return this.$store.getters.getPostById(this.postId)
    }
  },
  methods: {
    likePost() {
      this.$store.dispatch('incrementLikes', this.postId)
    }
  }
}
</script>

<style scoped>
/* Lisame natuke stiili */
.avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  margin-left: 10px;
}

.post-image {
  max-width: 100%;
  height: auto;
  padding: 0 10px;
  border-radius: 10px;
  
}
.everypost {
    display: flex;
    flex-direction: column;
    border: 2px solid #e7e6e6;
    border-radius: 8px;
    margin-left: 10%;
    margin-right: 10%;
    background-color: #cfd8d7;
    width: auto;
    margin-top: 2vh;
}
.everypost p {
    margin-left: 10px;
    font-size: xx-large;
}
.postHeader {
    display: flex;
    align-items: center;
    width: 100%;
    margin-bottom: 5px;
}
.postHeader span {
    margin-left: auto;
    margin-right: 10px;
}
.postHeader h3 {
    margin-left: 2vw;
}
.postfooter {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    margin-top: 5px;
    gap: 5px;
    margin-left: 10px;
    margin-right: 10px;
}
.postfooter img {
    height: 4%;
    width: 4%;
}
.postfooter span {
    margin-top: 9px;
}

button {
  margin-right: 10px;
}
</style>
